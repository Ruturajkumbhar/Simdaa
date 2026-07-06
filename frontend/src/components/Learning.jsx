import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import LearningBox from './LearningBox';

const Learning = () => {
    const navigate = useNavigate();
    const [learningData, setLearningData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showPopup, setShowPopup] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');

    useEffect(() => {
        fetchLearningContent();
    }, []);

    const fetchLearningContent = async () => {
        try {
            const response = await api.get('/learning');
            setLearningData(response.data.data);
            setLoading(false);
        } catch (error) {
            if (error.response?.status === 401) {
                // User is not authenticated, show login/register
                setError('Please create an account to access learning resources');
                setShowPopup(true);
            } else {
                setError('Failed to load learning content');
            }
            setLoading(false);
            console.error('Error fetching learning content:', error);
        }
    };

    const handleExploreClick = (option) => {
        const isAuthenticated = !!localStorage.getItem('token');
        if (isAuthenticated) {
            alert(`You clicked ${option.title}. More features coming soon!`);
        } else {
            setSelectedOption(option.title);
            setShowPopup(true);
        }
    };

    const handleCreateAccount = () => {
        navigate('/register');
    };

    const handleLogin = () => {
        navigate('/login');
    };

    if (loading) {
        return (
            <div className="learning-page">
                <div className="container">
                    <div className="loading-spinner">Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="learning-page">
            <div className="container">
                <h1 className="page-title">Learning Center</h1>
                <p className="learning-subtitle">
                    Enhance your skills and advance your career with our learning resources
                </p>

                {error && !showPopup && (
                    <div className="error-message">{error}</div>
                )}

                {learningData && !error && (
                    <div className="learning-grid">
                        <LearningBox
                            title={learningData.courses.title}
                            description={learningData.courses.description}
                            features={learningData.courses.features}
                            icon={learningData.courses.icon}
                            onExplore={() => handleExploreClick(learningData.courses)}
                        />
                        <LearningBox
                            title={learningData.aptitude.title}
                            description={learningData.aptitude.description}
                            features={learningData.aptitude.features}
                            icon={learningData.aptitude.icon}
                            onExplore={() => handleExploreClick(learningData.aptitude)}
                        />
                        <LearningBox
                            title={learningData.certification.title}
                            description={learningData.certification.description}
                            features={learningData.certification.features}
                            icon={learningData.certification.icon}
                            onExplore={() => handleExploreClick(learningData.certification)}
                        />
                    </div>
                )}

                {/* Popup Modal */}
                {showPopup && (
                    <div className="popup-overlay">
                        <div className="popup-modal">
                            <button 
                                className="popup-close" 
                                onClick={() => setShowPopup(false)}
                            >
                                ×
                            </button>
                            <h2>Create Account Required</h2>
                            <p>
                                Please create an account or login to access the 
                                {selectedOption && ` ${selectedOption}`} section.
                            </p>
                            <div className="popup-buttons">
                                <button 
                                    className="popup-register-btn"
                                    onClick={handleCreateAccount}
                                >
                                    Create Account
                                </button>
                                <button 
                                    className="popup-login-btn"
                                    onClick={handleLogin}
                                >
                                    Login
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Learning;
