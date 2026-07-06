// Learning controller - handles learning page data

const getLearningContent = (req, res) => {
    try {
        const learningData = {
            courses: {
                title: '📚 Courses',
                description: 'Access our comprehensive library of professional courses designed to enhance your skills. From web development to data science, we have courses for every level.',
                features: ['100+ video lectures', 'Practical projects', 'Expert instructors', 'Lifetime access'],
                icon: '📚'
            },
            aptitude: {
                title: '🧠 Aptitude Test',
                description: 'Take our scientifically designed aptitude tests to assess your strengths and identify areas for improvement. Get personalized recommendations for your career path.',
                features: ['Cognitive assessment', 'Personality evaluation', 'Skill gap analysis', 'Detailed reports'],
                icon: '🧠'
            },
            certification: {
                title: '🎓 Certification',
                description: 'Earn industry-recognized certifications to validate your skills and boost your career. Our certifications are trusted by top companies worldwide.',
                features: ['Global recognition', 'Digital badges', 'Exam preparation', 'Career advancement'],
                icon: '🎓'
            }
        };
        
        res.status(200).json({
            success: true,
            data: learningData
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { getLearningContent };
