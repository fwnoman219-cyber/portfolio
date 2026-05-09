import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from './components/Login';
import AdminPanel from './components/AdminPanel';
import GoToTop from './components/GoToTop';
import SakuraBackground from './components/SakuraBackground';
import Credentials from './components/Credentials';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5117/api/Public/portfolio-data')
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading Portfolio...</div>;

  const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    if (!token) return <Navigate to="/login" />;
    return children;
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={
            <>
              <SakuraBackground />
              <Navbar />
              <main>
                <Hero profile={data?.profile} />
                <About profile={data?.profile} />
                <Skills skills={data?.skills} />
                <Projects projects={data?.projects} />
                <Credentials credentials={data?.credentials} />
                <Experience experiences={data?.experiences} />
                <Contact profile={data?.profile} />
              </main>
              <Footer profile={data?.profile} />
              <GoToTop />
            </>
          } />
          
          <Route path="/login" element={<Login />} />
          
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
