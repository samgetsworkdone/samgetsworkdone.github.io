import avatar from '../assets/images/avatar.jpg';
import hero from '../assets/images/hero.jpg';
import type { SiteConfig } from '../types';

const siteConfig: SiteConfig = {
    website: 'https://samgetsworkdone.github.io', // Update to your actual GitHub Pages URL
    avatar: {
        src: avatar,
        alt: 'Sam Osborn'
    },
    title: 'Sam Osborn',
    subtitle: 'Software Architect',
    description: 'Data platforms, AI agents, and distributed systems.',
    image: {
        src: '/dante-preview.jpg',
        alt: 'Dante - Astro.js and Tailwind CSS theme'
    },
    headerNavLinks: [
        {
            text: 'Home',
            href: '/'
        },
        {
            text: 'Projects',
            href: '/projects'
        },
        {
            text: 'Blog',
            href: '/blog'
        },
        {
            text: 'Tags',
            href: '/tags'
        }
    ],
    footerNavLinks: [
        {
            text: 'About',
            href: '/about'
        },
        {
            text: 'Contact',
            href: '/contact'
        }
    ],
    socialLinks: [],
    hero: {
        title: 'Hi There & Welcome to My Corner of the Web!',
        text: "I'm **Sam Osborn**, a Software Architect specializing in data platforms, AI agents, and distributed systems.\nI design and build data infrastructure, pipelines, and governance systems for fintech and AI applications.\n\nFeel free to explore my work on [GitHub](https://github.com/samgetsworkdone) or [LinkedIn](https://www.linkedin.com/in/sam-osborn-260874b6/).",
        image: {
            src: hero,
            alt: 'Sam Osborn'
        },
        actions: [
            {
                text: 'Get in Touch',
                href: '/contact'
            }
        ]
    },
    subscribe: {
        enabled: false
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;
