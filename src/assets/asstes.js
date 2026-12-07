import { FaCode, FaDesktop, FaMicrochip, FaMobile, FaReact, FaRProject, FaSchool } from 'react-icons/fa6'
import profileImg from '../assets/profile.avif'
import { FaProjectDiagram } from 'react-icons/fa'

import {FaPalette, FaServer, FaGlobe } from 'react-icons/fa';


export const assets = {
    profileImg,
}


export const navMenu = ['Home', 'Work', 'Skills', 'About', 'Contact']



export const skillsData = [
    {
        icon: FaReact,
        title: 'Frontend Development',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js']
    },
    {
        icon: FaPalette,
        title: 'UI & Styling',
        technologies: ['Tailwind CSS', 'Bootstrap', 'Framer Motion', 'Responsive Web Design']
    },
    {
        icon: FaServer,
        title: 'Backend & Databases',
        technologies: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Mongoose', 'MySQL', 'SQL']
    },
    {
        icon: FaCode,
        title: 'Tools & OS',
        technologies: ['Git', 'GitHub', 'Linux']
    },
    {
        icon: FaGlobe,
        title: 'CMS & E-commerce',
        technologies: ['WordPress', 'Shopify', 'Hostinger Website Builder']
    }
];


export const projectData = [
  {
    title: 'OneSales1',
    description: 'A smart loan aggregation and management platform built using HTML, CSS and JavaScript with Hostinger Website Builder.',
    image: '/images/onesales1.png',
    tech: ['HTML', 'CSS', 'JavaScript', 'Hostinger'],
    liveLink: 'https://your-onesales1-link.com'
  },
  {
    title: 'Personal Portfolio',
    description: 'A responsive developer portfolio built with React, Express.js, MongoDB and Mongoose.',
    image: '/images/portfolio.png',
    tech: ['React', 'Express.js', 'MongoDB', 'Mongoose'],
    liveLink: 'https://your-portfolio-link.com'
  }
]

export const profileData = [
   {
        icon: FaCode,
        title: 'Technologies',
        technologies: ['JavaScript', 'Python', 'React.js', 'Node.js', 'Express.js']
    },
    {
        icon: FaSchool,
        title: 'Education',
        technologies: ['B.Sc. Computer Science', 'Kirti College, Mumbai']
    }
]