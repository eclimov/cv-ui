// src/data.js
// All the data for your CV is stored here.
// Replace the content with your own.

import { faHtml5, faCss3Alt, faJsSquare, faReact, faNodeJs, faPython, faGitAlt } from '@fortawesome/free-brands-svg-icons';
import { faDatabase } from '@fortawesome/free-solid-svg-icons';

export const cvData = {
    name: 'Alex Doe',
    jobTitles: ['Full-Stack Developer', 'UI/UX Enthusiast', 'Problem Solver'],
    about: {
        title: 'Passionate Developer & Lifelong Learner',
        description: "Hello! I'm a creative and detail-oriented Full-Stack Developer with a passion for building intuitive and efficient web applications. With a solid foundation in both front-end and back-end technologies, I enjoy turning complex problems into simple, beautiful, and functional designs. I'm always eager to learn new technologies and collaborate with teams to create amazing digital experiences.",
        // Place your photo in the public folder
        photo: '/profile-photo.jpg'
    },
    skills: [
        { name: 'HTML5', icon: faHtml5 },
        { name: 'CSS3', icon: faCss3Alt },
        { name: 'JavaScript', icon: faJsSquare },
        { name: 'React', icon: faReact },
        { name: 'Node.js', icon: faNodeJs },
        { name: 'SQL', icon: faDatabase },
        { name: 'Python', icon: faPython },
        { name: 'Git', icon: faGitAlt },
    ],
    experience: [
        {
            role: 'Senior Web Developer',
            company: 'Tech Solutions Inc.',
            period: '2022 - Present',
            description: 'Leading the development of client-facing web applications using React and Node.js. Mentoring junior developers and improving code quality through reviews and best practices.'
        },
        {
            role: 'Junior Developer',
            company: 'Creative Agency Co.',
            period: '2020 - 2022',
            description: 'Developed and maintained company websites using HTML, CSS, and JavaScript. Collaborated with designers to implement responsive and pixel-perfect UIs.'
        },
        {
            role: 'Web Development Intern',
            company: 'Innovate Startups',
            period: '2019',
            description: 'Assisted the development team with bug fixes, feature implementation, and testing on various web projects.'
        }
    ],
    projects: [
        {
            title: 'E-Commerce Platform',
            description: 'A full-featured online store built with the MERN stack, including payment gateway integration and an admin dashboard.',
            image: 'https://via.placeholder.com/800x450/1a1a2e/e94560?text=Project+One',
            liveUrl: '#',
            sourceUrl: '#'
        },
        {
            title: 'Task Management App',
            description: 'A responsive task management application using React and Firebase for real-time data synchronization and user authentication.',
            image: 'https://via.placeholder.com/800x450/1a1a2e/e94560?text=Project+Two',
            liveUrl: '#',
            sourceUrl: '#'
        },
        {
            title: 'Data Visualization Dashboard',
            description: 'An interactive dashboard for visualizing complex datasets using D3.js, providing insightful charts and graphs.',
            image: 'https://via.placeholder.com/800x450/1a1a2e/e94560?text=Project+Three',
            liveUrl: '#',
            sourceUrl: '#'
        }
    ],
    contact: {
        email: 'youremail@example.com',
        socials: [
            { name: 'GitHub', url: '#', icon: 'fa-brands fa-github' },
            { name: 'LinkedIn', url: '#', icon: 'fa-brands fa-linkedin-in' },
            { name: 'Twitter', url: '#', icon: 'fa-brands fa-twitter' },
        ]
    },
    // Place your CV file in the public folder
    cvUrl: '/cv.pdf'
};