import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

const Career = () => {
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const response = await api.get('/jobs');
            setJobs(response.data.jobs);
            setLoading(false);
        } catch (error) {
            setError('Failed to load job openings');
            setLoading(false);
            console.error('Error fetching jobs:', error);
        }
    };

    const handleLearningClick = () => {
        const isAuthenticated = !!localStorage.getItem('token');
        if (isAuthenticated) {
            navigate('/learning');
        } else {
            alert('Please create an account to access learning resources');
            navigate('/register');
        }
    };

    return (
        <div className="career-page">
            <div className="container">
                <h1 className="page-title">Career Opportunities</h1>
                
                {/* Learning Section */}
                <div className="learning-section">
                    <div className="learning-banner">
                        <div className="learning-content">
                            <h2>🚀 Grow Your Career</h2>
                            <p>
                                Access our learning platform to upskill, get certified, 
                                and advance your career. We offer courses, aptitude tests, 
                                and professional certifications.
                            </p>
                            <button 
                                onClick={handleLearningClick} 
                                className="learning-btn"
                            >
                                Explore Learning →
                            </button>
                        </div>
                    </div>
                </div>

                {/* Job Openings */}
                <div className="jobs-section">
                    <h2 className="section-title">Current Openings</h2>
                    
                    {loading && <p>Loading jobs...</p>}
                    {error && <p className="error-message">{error}</p>}

                    {!loading && !error && (
                        <div className="jobs-grid">
                            {jobs.length === 0 ? (
                                <p className="no-jobs">No job openings available at the moment.</p>
                            ) : (
                                jobs.map((job) => (
                                    <div key={job._id} className="job-card">
                                        <div className="job-header">
                                            <h3>{job.title}</h3>
                                            <span className={`job-type ${job.type.toLowerCase()}`}>
                                                {job.type}
                                            </span>
                                        </div>
                                        <div className="job-details">
                                            <p><strong>Department:</strong> {job.department}</p>
                                            <p><strong>Location:</strong> {job.location}</p>
                                            {job.salary && (
                                                <p><strong>Salary:</strong> {job.salary}</p>
                                            )}
                                            <p className="job-description">{job.description}</p>
                                        </div>
                                        <div className="job-requirements">
                                            <strong>Requirements:</strong>
                                            <ul>
                                                {job.requirements.map((req, index) => (
                                                    <li key={index}>{req}</li>
                                                ))}
                                            </ul>
                                        </div>
                                        <button className="apply-btn">Apply Now</button>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Career;
