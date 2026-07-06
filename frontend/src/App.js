import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Career from './components/Career';
import AboutUs from './components/AboutUs';
import Learning from './components/Learning';
import Login from './components/Login';
import Register from './components/Register';
import './styles/App.css';

const App = () => {
    const isAuthenticated = !!localStorage.getItem('token');

    return (
        <Router>
            <div className="app">
                <Header />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/career" element={<Career />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/learning" element={
                            isAuthenticated ? <Learning /> : <Navigate to="/login" />
                        } />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
};

export default App;
