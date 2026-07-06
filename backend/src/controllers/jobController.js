const JobOpening = require('../models/JobOpening');

// Get all active jobs
const getJobs = async (req, res) => {
    try {
        const jobs = await JobOpening.find({ isActive: true });
        res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get single job by ID
const getJobById = async (req, res) => {
    try {
        const job = await JobOpening.findById(req.params.id);
        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }
        res.status(200).json({
            success: true,
            job
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Create job (Admin only - for demo)
const createJob = async (req, res) => {
    try {
        const job = await JobOpening.create(req.body);
        res.status(201).json({
            success: true,
            job
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Seed initial jobs if none exist
const seedJobs = async () => {
    const count = await JobOpening.countDocuments();
    if (count === 0) {
        const jobs = [
            {
                title: 'Senior React Developer',
                department: 'Engineering',
                location: 'Remote',
                type: 'Full-time',
                description: 'We are looking for an experienced React developer to join our team. You will be building amazing web applications using React, Redux, and modern JavaScript.',
                requirements: ['5+ years of React experience', 'Strong JavaScript skills', 'Experience with state management', 'Good communication skills'],
                salary: '$100k - $140k'
            },
            {
                title: 'Node.js Backend Developer',
                department: 'Engineering',
                location: 'New York, USA',
                type: 'Full-time',
                description: 'Join our backend team to build scalable APIs and microservices. You will work with Node.js, Express, MongoDB, and cloud technologies.',
                requirements: ['3+ years of Node.js experience', 'Experience with MongoDB', 'Knowledge of REST APIs', 'Understanding of microservices'],
                salary: '$90k - $130k'
            },
            {
                title: 'UI/UX Designer',
                department: 'Design',
                location: 'San Francisco, USA',
                type: 'Full-time',
                description: 'We need a creative UI/UX designer to design beautiful and intuitive user interfaces. You will work closely with developers to bring designs to life.',
                requirements: ['4+ years of UI/UX experience', 'Proficient in Figma/Sketch', 'Understanding of user research', 'Portfolio required'],
                salary: '$80k - $120k'
            },
            {
                title: 'DevOps Engineer',
                department: 'Engineering',
                location: 'Remote',
                type: 'Contract',
                description: 'Looking for a DevOps engineer to manage our cloud infrastructure, CI/CD pipelines, and ensure high availability of our services.',
                requirements: ['3+ years of DevOps experience', 'AWS/Azure/GCP', 'Docker and Kubernetes', 'CI/CD tools'],
                salary: '$95k - $135k'
            },
            {
                title: 'Marketing Intern',
                department: 'Marketing',
                location: 'Austin, USA',
                type: 'Internship',
                description: 'Great opportunity for marketing students to gain real-world experience. You will assist in digital marketing campaigns and content creation.',
                requirements: ['Currently enrolled in Marketing/Communications', 'Basic knowledge of social media', 'Creative thinking', 'Good writing skills'],
                salary: '$20/hour'
            }
        ];
        
        await JobOpening.insertMany(jobs);
        console.log('✅ Sample jobs seeded successfully!');
    }
};

module.exports = { getJobs, getJobById, createJob, seedJobs };
