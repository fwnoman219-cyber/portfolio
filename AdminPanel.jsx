import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminPanel.css';

const API = 'http://localhost:5117/api/Admin';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('profile');
    const [profile, setProfile] = useState(null);
    const [skills, setSkills] = useState([]);
    const [projects, setProjects] = useState([]);
    const [messages, setMessages] = useState([]);
    const [credentials, setCredentials] = useState([]);
    const [toast, setToast] = useState(null);
    const [photoUploading, setPhotoUploading] = useState(false);

    // Skills
    const [newSkill, setNewSkill] = useState({ name: '', category: 'Frontend', percentage: 0 });
    const [editingSkill, setEditingSkill] = useState(null);
    // Credentials
    const [newCredential, setNewCredential] = useState({ title: '', category: 'Certificate', fileUrl: '' });
    const [credUploading, setCredUploading] = useState(false);
    const [editingCredential, setEditingCredential] = useState(null);
    // Projects form
    const [newProject, setNewProject] = useState({ title: '', description: '', category: '', tags: '', imageUrl: '', liveDemo: '', githubUrl: '' });
    const [editingProject, setEditingProject] = useState(null);
    // Experiences form
    const [experiences, setExperiences] = useState([]);
    const [newExperience, setNewExperience] = useState({ title: '', organization: '', dateRange: '', description: '', type: 'Work', grade: '', order: 0 });
    const [editingExperience, setEditingExperience] = useState(null);

    const navigate = useNavigate();

    const scrollToTopForm = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };

    const fetchWithAuth = async (url, options = {}) => {
        const token = localStorage.getItem('token');
        if (!token) { navigate('/login'); return null; }
        const headers = { ...options.headers, 'Authorization': `Bearer ${token}` };
        const res = await fetch(url, { ...options, headers });
        if (res.status === 401) { localStorage.removeItem('token'); navigate('/login'); return null; }
        return res;
    };

    useEffect(() => {
        const load = async () => {
            const pRes  = await fetchWithAuth(`${API}/profile`);
            if (pRes)  setProfile(await pRes.json());
            const sRes  = await fetchWithAuth(`${API}/skills`);
            if (sRes)  setSkills(await sRes.json());
            const prRes = await fetchWithAuth(`${API}/projects`);
            if (prRes) setProjects(await prRes.json());
            const mRes  = await fetchWithAuth(`${API}/messages`);
            if (mRes)  setMessages(await mRes.json());
            const eRes  = await fetchWithAuth(`${API}/experiences`);
            if (eRes)  setExperiences(await eRes.json());
            const cRes  = await fetchWithAuth(`${API}/credentials`);
            if (cRes)  setCredentials(await cRes.json());
        };
        load();
    }, []);

    const handleLogout = () => { localStorage.removeItem('token'); window.location.href = '/'; };

    // ---- Profile ----
    const handleProfileSave = async (e) => {
        e.preventDefault();
        const res = await fetchWithAuth(`${API}/profile`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profile)
        });
        if (res?.ok) showToast('Profile updated successfully!');
        else showToast('Failed to update profile', 'error');
    };

    const setPField = (key, val) => setProfile(p => ({ ...p, [key]: val }));

    // ---- Photo Upload ----
    const handlePhotoFile = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setPhotoUploading(true);
        const token = localStorage.getItem('token');
        const formData = new FormData();
        formData.append('file', file);
        try {
            const res = await fetch(`${API}/upload-photo`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });
            if (res.ok) {
                const { url } = await res.json();
                setPField('imageUrl', url);
                showToast('Photo uploaded! Click "Save All Changes" to apply.');
            } else {
                showToast('Failed to upload photo', 'error');
            }
        } catch {
            showToast('Upload error', 'error');
        } finally {
            setPhotoUploading(false);
        }
    };

    // ---- Skills ----
    const handleAddSkill = async (e) => {
        e.preventDefault();
        const method = editingSkill ? 'PUT' : 'POST';
        const url = editingSkill ? `${API}/skills/${editingSkill.id}` : `${API}/skills`;
        
        const res = await fetchWithAuth(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newSkill)
        });
        if (res?.ok) {
            const result = await res.json();
            if (editingSkill) {
                setSkills(s => s.map(x => x.id === result.id ? result : x));
                showToast('Skill updated!');
                setEditingSkill(null);
            } else {
                setSkills(s => [...s, result]);
                showToast('Skill added!');
            }
            setNewSkill({ name: '', category: 'Frontend', percentage: 0 });
        }
    };

    const startEditSkill = (skill) => {
        setEditingSkill(skill);
        setNewSkill({ name: skill.name, category: skill.category, percentage: skill.percentage });
        scrollToTopForm();
    };

    const handleDeleteSkill = async (id) => {
        await fetchWithAuth(`${API}/skills/${id}`, { method: 'DELETE' });
        setSkills(s => s.filter(x => x.id !== id));
        showToast('Skill removed');
    };

    // ---- Credentials ----
    const handleCredentialFile = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setCredUploading(true);
        const token = localStorage.getItem('token');
        const formData = new FormData();
        formData.append('file', file);
        try {
            const res = await fetch(`${API}/upload-credential`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            });
            if (res.ok) {
                const { url } = await res.json();
                setNewCredential(c => ({ ...c, fileUrl: url }));
                showToast('Credential file uploaded!');
            } else {
                showToast('Failed to upload file', 'error');
            }
        } catch {
            showToast('Upload error', 'error');
        } finally {
            setCredUploading(false);
        }
    };

    const handleAddCredential = async (e) => {
        e.preventDefault();
        const method = editingCredential ? 'PUT' : 'POST';
        const url = editingCredential ? `${API}/credentials/${editingCredential.id}` : `${API}/credentials`;

        const res = await fetchWithAuth(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCredential)
        });
        if (res?.ok) {
            const result = await res.json();
            if (editingCredential) {
                setCredentials(c => c.map(x => x.id === result.id ? result : x));
                showToast('Credential updated!');
                setEditingCredential(null);
            } else {
                setCredentials(c => [...c, result]);
                showToast('Credential added!');
            }
            setNewCredential({ title: '', category: 'Certificate', fileUrl: '' });
        }
    };

    const startEditCredential = (cred) => {
        setEditingCredential(cred);
        setNewCredential({ title: cred.title, category: cred.category, fileUrl: cred.fileUrl });
        scrollToTopForm();
    };

    const handleDeleteCredential = async (id) => {
        await fetchWithAuth(`${API}/credentials/${id}`, { method: 'DELETE' });
        setCredentials(c => c.filter(x => x.id !== id));
        showToast('Credential removed');
    };

    // ---- Projects ----
    const handleAddProject = async (e) => {
        e.preventDefault();
        const method = editingProject ? 'PUT' : 'POST';
        const url = editingProject ? `${API}/projects/${editingProject.id}` : `${API}/projects`;

        const res = await fetchWithAuth(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: newProject.title,
                description: newProject.description,
                category: newProject.category,
                tags: newProject.tags,
                imageUrl: newProject.imageUrl,
                liveDemoUrl: newProject.liveDemo,
                githubUrl: newProject.githubUrl
            })
        });
        if (res?.ok) {
            const result = await res.json();
            if (editingProject) {
                setProjects(p => p.map(x => x.id === result.id ? result : x));
                showToast('Project updated!');
                setEditingProject(null);
            } else {
                setProjects(p => [...p, result]);
                showToast('Project added!');
            }
            setNewProject({ title: '', description: '', category: '', tags: '', imageUrl: '', liveDemo: '', githubUrl: '' });
        }
    };

    const startEditProject = (p) => {
        setEditingProject(p);
        setNewProject({
            title: p.title,
            description: p.description,
            category: p.category,
            tags: p.tags,
            imageUrl: p.imageUrl,
            liveDemo: p.liveDemoUrl,
            githubUrl: p.githubUrl
        });
        scrollToTopForm();
    };

    const handleDeleteProject = async (id) => {
        await fetchWithAuth(`${API}/projects/${id}`, { method: 'DELETE' });
        setProjects(p => p.filter(x => x.id !== id));
        showToast('Project removed');
    };

    // ---- Experiences ----
    const handleAddExperience = async (e) => {
        e.preventDefault();
        const method = editingExperience ? 'PUT' : 'POST';
        const url = editingExperience ? `${API}/experiences/${editingExperience.id}` : `${API}/experiences`;

        const res = await fetchWithAuth(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newExperience)
        });
        if (res?.ok) {
            const result = await res.json();
            if (editingExperience) {
                setExperiences(exp => exp.map(x => x.id === result.id ? result : x).sort((a, b) => a.order - b.order));
                showToast('Experience updated!');
                setEditingExperience(null);
            } else {
                setExperiences(exp => [...exp, result].sort((a, b) => a.order - b.order));
                showToast('Experience added!');
            }
            setNewExperience({ title: '', organization: '', dateRange: '', description: '', type: 'Work', grade: '', order: 0 });
        }
    };

    const startEditExperience = (ex) => {
        setEditingExperience(ex);
        setNewExperience({ ...ex });
        scrollToTopForm();
    };

    const handleDeleteExperience = async (id) => {
        await fetchWithAuth(`${API}/experiences/${id}`, { method: 'DELETE' });
        setExperiences(exp => exp.filter(x => x.id !== id));
        showToast('Experience removed');
    };

    const navItems = [
        { key: 'profile',     label: 'Profile',      icon: '👤' },
        { key: 'skills',      label: 'Skills',       icon: '⚡' },
        { key: 'projects',    label: 'Projects',     icon: '🚀' },
        { key: 'experiences', label: 'Experiences',  icon: '💼' },
        { key: 'credentials', label: 'Credentials',  icon: '📄' },
        { key: 'messages',    label: 'Messages',     icon: '✉️'  },
    ];

    return (
        <div className="ap-root">
            {/* Toast Notification */}
            {toast && (
                <div className={`ap-toast ${toast.type === 'error' ? 'ap-toast-error' : ''}`}>
                    {toast.type === 'error' ? '✗' : '✓'} {toast.msg}
                </div>
            )}

            {/* Sidebar */}
            <aside className="ap-sidebar">
                <div className="ap-sidebar-logo">
                    <span className="ap-logo-icon">⚙</span>
                    <span>Admin Panel</span>
                </div>

                <nav className="ap-nav">
                    {navItems.map(item => (
                        <button
                            key={item.key}
                            className={`ap-nav-btn ${activeTab === item.key ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.key)}
                        >
                            <span className="ap-nav-icon">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="ap-sidebar-footer">
                    <button className="ap-portfolio-btn" onClick={() => window.location.href = '/'}>
                        ← View Portfolio
                    </button>
                    <button className="ap-logout-btn" onClick={handleLogout}>
                        🚪 Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ap-main">

                {/* ======================== PROFILE ======================== */}
                {activeTab === 'profile' && profile && (
                    <div className="ap-section">
                        <div className="ap-section-header">
                            <h2>Profile Settings</h2>
                            <p>Update your personal information and social links</p>
                        </div>

                        <form onSubmit={handleProfileSave}>
                            {/* Profile Photo Preview */}
                            <div className="ap-photo-card">
                                <div className="ap-photo-preview-wrap">
                                    <img
                                        className="ap-photo-preview"
                                        src={profile.imageUrl || 'https://placehold.co/100x100/00a3ff/fff?text=?'}
                                        alt="Profile"
                                        onError={(e) => e.target.src = 'https://placehold.co/100x100/00a3ff/fff?text=?'}
                                    />
                                    {photoUploading && <div className="ap-photo-overlay">⏳</div>}
                                </div>
                                <div className="ap-photo-info">
                                    <h4>Profile Photo</h4>
                                    <p>Choose an image from your computer (JPG, PNG, GIF, WebP)</p>
                                    <label className="ap-file-label">
                                        {photoUploading ? 'Uploading…' : '📂 Choose File'}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="ap-file-input"
                                            disabled={photoUploading}
                                            onChange={handlePhotoFile}
                                        />
                                    </label>
                                    {profile.imageUrl && (
                                        <p className="ap-photo-url" title={profile.imageUrl}>
                                            ✓ {profile.imageUrl.split('/').pop()}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="ap-grid-2">
                                <div className="ap-field">
                                    <label>Full Name</label>
                                    <input className="ap-input" type="text" value={profile.name || ''} onChange={e => setPField('name', e.target.value)} />
                                </div>
                                <div className="ap-field">
                                    <label>Title</label>
                                    <input className="ap-input" type="text" value={profile.title || ''} onChange={e => setPField('title', e.target.value)} />
                                </div>
                                <div className="ap-field">
                                    <label>Subtitle</label>
                                    <input className="ap-input" type="text" value={profile.subTitle || ''} onChange={e => setPField('subTitle', e.target.value)} />
                                </div>
                                <div className="ap-field">
                                    <label>Email</label>
                                    <input className="ap-input" type="email" value={profile.email || ''} onChange={e => setPField('email', e.target.value)} />
                                </div>
                                <div className="ap-field">
                                    <label>Phone</label>
                                    <input className="ap-input" type="text" value={profile.phone || ''} onChange={e => setPField('phone', e.target.value)} />
                                </div>
                                <div className="ap-field">
                                    <label>GitHub URL</label>
                                    <input className="ap-input" type="url" value={profile.githubUrl || ''} onChange={e => setPField('githubUrl', e.target.value)} />
                                </div>
                                <div className="ap-field">
                                    <label>LinkedIn URL</label>
                                    <input className="ap-input" type="url" value={profile.linkedInUrl || ''} onChange={e => setPField('linkedInUrl', e.target.value)} />
                                </div>
                                <div className="ap-field">
                                    <label>WhatsApp URL</label>
                                    <input className="ap-input" type="url" value={profile.whatsAppUrl || ''} onChange={e => setPField('whatsAppUrl', e.target.value)} />
                                </div>
                            </div>

                            <div className="ap-field">
                                <label>Bio</label>
                                <textarea className="ap-input ap-textarea" value={profile.bio || ''} onChange={e => setPField('bio', e.target.value)} />
                            </div>

                            <div className="ap-actions">
                                <button type="submit" className="ap-btn-save">
                                    💾 Save All Changes
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* ======================== SKILLS ======================== */}
                {activeTab === 'skills' && (
                    <div className="ap-section">
                        <div className="ap-section-header">
                            <h2>Skills</h2>
                            <p>Add or remove your technical skills</p>
                        </div>

                        {/* Add Skill Card */}
                        <div className="ap-card">
                            <h4>{editingSkill ? '✎ Update Skill' : '➕ Add New Skill'}</h4>
                            <form onSubmit={handleAddSkill} className="ap-inline-form">
                                <div className="ap-field">
                                    <label>Skill Name</label>
                                    <input className="ap-input" type="text" placeholder="e.g. React" value={newSkill.name} onChange={e => setNewSkill(s => ({ ...s, name: e.target.value }))} required />
                                </div>
                                <div className="ap-field">
                                    <label>Category</label>
                                    <select className="ap-input" value={newSkill.category} onChange={e => setNewSkill(s => ({ ...s, category: e.target.value }))}>
                                        <option>Frontend</option>
                                        <option>Backend</option>
                                        <option>Database</option>
                                        <option>DevOps</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div className="ap-field">
                                    <label>Percentage (0-100)</label>
                                    <input className="ap-input" type="number" min="0" max="100" placeholder="e.g. 85" value={newSkill.percentage} onChange={e => setNewSkill(s => ({ ...s, percentage: parseInt(e.target.value) || 0 }))} required />
                                </div>
                                <button type="submit" className="ap-btn-save ap-btn-tight">{editingSkill ? 'Update Skill' : 'Add Skill'}</button>
                                {editingSkill && <button type="button" className="ap-btn-cancel" onClick={() => { setEditingSkill(null); setNewSkill({ name: '', category: 'Frontend', percentage: 0 }); }}>Cancel</button>}
                            </form>
                        </div>

                        {/* Skills List */}
                        <div className="ap-skills-grid">
                            {skills.map(skill => (
                                <div key={skill.id} className="ap-skill-chip" style={{ position: 'relative', overflow: 'hidden' }}>
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', width: `${skill.percentage}%`, background: 'var(--primary-color)' }}></div>
                                    <span className="ap-chip-badge">{skill.category}</span>
                                    <span className="ap-chip-name">{skill.name} <small>({skill.percentage}%)</small></span>
                                    <div className="ap-chip-actions" style={{ display: 'flex', gap: '5px', zIndex: 2 }}>
                                        <button className="ap-chip-edit" onClick={() => startEditSkill(skill)} title="Edit">✎</button>
                                        <button className="ap-chip-del" onClick={() => handleDeleteSkill(skill.id)} title="Delete">✕</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ======================== PROJECTS ======================== */}
                {activeTab === 'projects' && (
                    <div className="ap-section">
                        <div className="ap-section-header">
                            <h2>Projects</h2>
                            <p>Manage your portfolio projects</p>
                        </div>

                        {/* Add Project Card */}
                        <div className="ap-card">
                            <h4>{editingProject ? '✎ Update Project' : '➕ Add New Project'}</h4>
                            <form onSubmit={handleAddProject}>
                                <div className="ap-grid-2">
                                    <div className="ap-field">
                                        <label>Title</label>
                                        <input className="ap-input" type="text" value={newProject.title} onChange={e => setNewProject(p => ({ ...p, title: e.target.value }))} required />
                                    </div>
                                    <div className="ap-field">
                                        <label>Category</label>
                                        <input className="ap-input" type="text" placeholder="e.g. React.js" value={newProject.category} onChange={e => setNewProject(p => ({ ...p, category: e.target.value }))} />
                                    </div>
                                    <div className="ap-field">
                                        <label>Image URL</label>
                                        <input className="ap-input" type="url" value={newProject.imageUrl} onChange={e => setNewProject(p => ({ ...p, imageUrl: e.target.value }))} />
                                    </div>
                                    <div className="ap-field">
                                        <label>Tags (comma separated)</label>
                                        <input className="ap-input" type="text" placeholder="React, .NET, SQL" value={newProject.tags} onChange={e => setNewProject(p => ({ ...p, tags: e.target.value }))} />
                                    </div>
                                    <div className="ap-field">
                                        <label>Live Demo URL</label>
                                        <input className="ap-input" type="url" value={newProject.liveDemo} onChange={e => setNewProject(p => ({ ...p, liveDemo: e.target.value }))} />
                                    </div>
                                    <div className="ap-field">
                                        <label>GitHub URL</label>
                                        <input className="ap-input" type="url" value={newProject.githubUrl} onChange={e => setNewProject(p => ({ ...p, githubUrl: e.target.value }))} />
                                    </div>
                                </div>
                                <div className="ap-field">
                                    <label>Description</label>
                                    <textarea className="ap-input ap-textarea" value={newProject.description} onChange={e => setNewProject(p => ({ ...p, description: e.target.value }))} />
                                </div>
                                <div className="ap-actions" style={{ display: 'flex', gap: '1rem' }}>
                                    <button type="submit" className="ap-btn-save">{editingProject ? 'Update Project' : 'Add Project'}</button>
                                    {editingProject && <button type="button" className="ap-btn-cancel" onClick={() => { setEditingProject(null); setNewProject({ title: '', description: '', category: '', tags: '', imageUrl: '', liveDemo: '', githubUrl: '' }); }}>Cancel</button>}
                                </div>
                            </form>
                        </div>

                        {/* Projects List */}
                        <div className="ap-project-list">
                            {projects.map(project => (
                                <div key={project.id} className="ap-project-row">
                                    <div className="ap-project-img-wrap">
                                        {project.imageUrl
                                            ? <img src={project.imageUrl} alt={project.title} onError={e => e.target.style.display='none'} />
                                            : <span>🚀</span>
                                        }
                                    </div>
                                    <div className="ap-project-info">
                                        <h4>{project.title}</h4>
                                        <p>{project.description}</p>
                                        <div className="ap-tags">
                                            {(project.tags || '').split(',').map((t, i) => (
                                                <span key={i} className="ap-tag">{t.trim()}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button className="ap-edit-btn" onClick={() => startEditProject(project)}>✎ Edit</button>
                                        <button className="ap-del-btn" onClick={() => handleDeleteProject(project.id)}>🗑 Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ======================== EXPERIENCES ======================== */}
                {activeTab === 'experiences' && (
                    <div className="ap-section">
                        <div className="ap-section-header">
                            <h2>Experiences</h2>
                            <p>Manage your work history and education</p>
                        </div>

                        {/* Add Experience Card */}
                        <div className="ap-card">
                            <h4>{editingExperience ? '✎ Update Experience' : '➕ Add New Experience'}</h4>
                            <form onSubmit={handleAddExperience}>
                                <div className="ap-grid-2">
                                    <div className="ap-field">
                                        <label>Title</label>
                                        <input className="ap-input" type="text" value={newExperience.title} onChange={e => setNewExperience(ex => ({ ...ex, title: e.target.value }))} required />
                                    </div>
                                    <div className="ap-field">
                                        <label>Organization / School</label>
                                        <input className="ap-input" type="text" value={newExperience.organization} onChange={e => setNewExperience(ex => ({ ...ex, organization: e.target.value }))} required />
                                    </div>
                                    <div className="ap-field">
                                        <label>Date Range</label>
                                        <input className="ap-input" type="text" placeholder="Jan 2020 - Present" value={newExperience.dateRange} onChange={e => setNewExperience(ex => ({ ...ex, dateRange: e.target.value }))} required />
                                    </div>
                                    <div className="ap-field">
                                        <label>Type</label>
                                        <select className="ap-input" value={newExperience.type} onChange={e => setNewExperience(ex => ({ ...ex, type: e.target.value }))}>
                                            <option value="Work">Work</option>
                                            <option value="Education">Education</option>
                                        </select>
                                    </div>
                                    <div className="ap-field">
                                        <label>Grade / GPA (Optional)</label>
                                        <input className="ap-input" type="text" value={newExperience.grade} onChange={e => setNewExperience(ex => ({ ...ex, grade: e.target.value }))} />
                                    </div>
                                    <div className="ap-field">
                                        <label>Display Order</label>
                                        <input className="ap-input" type="number" value={newExperience.order} onChange={e => setNewExperience(ex => ({ ...ex, order: parseInt(e.target.value) || 0 }))} />
                                    </div>
                                </div>
                                <div className="ap-field">
                                    <label>Description</label>
                                    <textarea className="ap-input ap-textarea" value={newExperience.description} onChange={e => setNewExperience(ex => ({ ...ex, description: e.target.value }))} required />
                                </div>
                                <div className="ap-actions" style={{ display: 'flex', gap: '1rem' }}>
                                    <button type="submit" className="ap-btn-save">{editingExperience ? 'Update Experience' : 'Add Experience'}</button>
                                    {editingExperience && <button type="button" className="ap-btn-cancel" onClick={() => { setEditingExperience(null); setNewExperience({ title: '', organization: '', dateRange: '', description: '', type: 'Work', grade: '', order: 0 }); }}>Cancel</button>}
                                </div>
                            </form>
                        </div>

                        {/* Experiences List */}
                        <div className="ap-project-list">
                            {experiences.map(exp => (
                                <div key={exp.id} className="ap-project-row">
                                    <div className="ap-project-info" style={{ width: '100%' }}>
                                        <h4>{exp.title} <span className="ap-tag" style={{ marginLeft: '10px' }}>{exp.type}</span></h4>
                                        <p style={{ margin: '0.5rem 0 0 0', fontWeight: 'bold' }}>{exp.organization}</p>
                                        <p style={{ margin: '0 0 0.5rem 0', color: '#666' }}>{exp.dateRange}</p>
                                        <p>{exp.description}</p>
                                        {exp.grade && <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '0.5rem' }}>Grade: {exp.grade}</p>}
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button className="ap-edit-btn" style={{ height: 'fit-content' }} onClick={() => startEditExperience(exp)}>✎ Edit</button>
                                        <button className="ap-del-btn" style={{ height: 'fit-content' }} onClick={() => handleDeleteExperience(exp.id)}>🗑 Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ======================== CREDENTIALS ======================== */}
                {activeTab === 'credentials' && (
                    <div className="ap-section">
                        <div className="ap-section-header">
                            <h2>Credentials</h2>
                            <p>Upload and manage your CV and certifications</p>
                        </div>

                        {/* Add Credential Card */}
                        <div className="ap-card">
                            <h4>{editingCredential ? '✎ Update Credential' : '➕ Add New Credential'}</h4>
                            <form onSubmit={handleAddCredential}>
                                <div className="ap-grid-2">
                                    <div className="ap-field">
                                        <label>Title</label>
                                        <input className="ap-input" type="text" placeholder="e.g. IsDB IT Scholarship" value={newCredential.title} onChange={e => setNewCredential(c => ({ ...c, title: e.target.value }))} required />
                                    </div>
                                    <div className="ap-field">
                                        <label>Category</label>
                                        <select className="ap-input" value={newCredential.category} onChange={e => setNewCredential(c => ({ ...c, category: e.target.value }))}>
                                            <option value="Certificate">Certificate</option>
                                            <option value="CV">CV / Resume</option>
                                        </select>
                                    </div>
                                    <div className="ap-field" style={{ gridColumn: 'span 2' }}>
                                        <label>Upload File (PDF or Image)</label>
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                            <label className="ap-file-label" style={{ flex: 1, textAlign: 'center' }}>
                                                {credUploading ? 'Uploading…' : '📁 Choose File'}
                                                <input
                                                    type="file"
                                                    accept="application/pdf,image/*"
                                                    className="ap-file-input"
                                                    disabled={credUploading}
                                                    onChange={handleCredentialFile}
                                                />
                                            </label>
                                            {newCredential.fileUrl && (
                                                <span style={{ flex: 2, color: 'var(--primary-color)', fontSize: '0.9rem', wordBreak: 'break-all' }}>
                                                    ✓ {newCredential.fileUrl.split('/').pop()}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="ap-actions" style={{ display: 'flex', gap: '1rem' }}>
                                    <button type="submit" className="ap-btn-save" disabled={!newCredential.fileUrl || !newCredential.title}>
                                        {editingCredential ? 'Update Credential' : 'Add Credential'}
                                    </button>
                                    {editingCredential && <button type="button" className="ap-btn-cancel" onClick={() => { setEditingCredential(null); setNewCredential({ title: '', category: 'Certificate', fileUrl: '' }); }}>Cancel</button>}
                                </div>
                            </form>
                        </div>

                        {/* Credentials List */}
                        <div className="ap-project-list">
                            {credentials.map(cred => (
                                <div key={cred.id} className="ap-project-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div className="ap-project-info" style={{ width: '100%' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            {cred.category === 'CV' ? <span style={{ fontSize: '2rem' }}>📄</span> : <span style={{ fontSize: '2rem' }}>🎓</span>}
                                            <div>
                                                <h4 style={{ margin: 0 }}>{cred.title} <span className="ap-tag" style={{ marginLeft: '10px', fontSize: '0.8rem' }}>{cred.category}</span></h4>
                                                <a href={cred.fileUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)', fontSize: '0.9rem', textDecoration: 'underline' }}>View File</a>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button className="ap-edit-btn" style={{ height: 'fit-content' }} onClick={() => startEditCredential(cred)}>✎ Edit</button>
                                        <button className="ap-del-btn" style={{ height: 'fit-content' }} onClick={() => handleDeleteCredential(cred.id)}>🗑 Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ======================== MESSAGES ======================== */}
                {activeTab === 'messages' && (
                    <div className="ap-section">
                        <div className="ap-section-header">
                            <h2>Contact Messages</h2>
                            <p>Messages submitted through your portfolio contact form</p>
                        </div>

                        <div className="ap-messages">
                            {messages.length === 0 && <p className="ap-empty">No messages yet.</p>}
                            {messages.map(msg => (
                                <div key={msg.id} className="ap-msg-card">
                                    <div className="ap-msg-header">
                                        <div className="ap-msg-avatar">{msg.name?.charAt(0).toUpperCase()}</div>
                                        <div>
                                            <strong>{msg.name}</strong>
                                            <span className="ap-msg-email">{msg.email}</span>
                                        </div>
                                        <span className="ap-msg-date">{new Date(msg.receivedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                    <div className="ap-msg-subject">{msg.subject}</div>
                                    <div className="ap-msg-body">{msg.message}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default AdminPanel;
