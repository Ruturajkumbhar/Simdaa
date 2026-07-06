import React from 'react';

const LearningBox = ({ title, description, features, icon, onExplore }) => {
    return (
        <div className="learning-box">
            <div className="box-header">
                <span className="box-icon">{icon}</span>
                <h3>{title}</h3>
            </div>
            <div className="box-content">
                <p className="box-description">{description}</p>
                {features && (
                    <ul className="box-features">
                        {features.map((feature, index) => (
                            <li key={index}>✓ {feature}</li>
                        ))}
                    </ul>
                )}
            </div>
            <button className="explore-btn" onClick={onExplore}>
                Explore & Learn More →
            </button>
        </div>
    );
};

export default LearningBox;
