import { LuMonitorSmartphone } from "react-icons/lu"
import { HiOutlineArrowsRightLeft } from "react-icons/hi2"
import { LuWrench } from "react-icons/lu"
import { TbTopologyStar3 } from "react-icons/tb"

import type { IconType } from "react-icons"

export interface Skills {
    id: number;
    title: string;
    description: string;
    icon: IconType;
    tags: string[];
    summary: string;
    iconColor: string;
    iconBg: string;
}

export const skill: Skills[] = [
    {
        id: 1,
        title: 'Front-End Core',
        description: 
            `Semantic, accessible, and reactive user interfaces`,
        icon: LuMonitorSmartphone,
        tags: [ 'React', 'Tailwind', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind ' ],
        summary: 'Primary Focus & Daily Drivers',
        iconColor: '#0159BF',
        iconBg: '#D9E3FF'
    },

    {
        id: 2,
        title: 'State & Data',
        description: 
            `Handling asynchronous payloads & app stores`,
        icon: HiOutlineArrowsRightLeft,
        tags: [ 'RESTful APIs', 'Fetch API', 'Axios', 'Context API', 'JSON Handling', 'Async Pipelines' ],
        summary: 'Reliable Data Contracts',
        iconColor: '#15687B',
        iconBg: '#ACEDFF'
    },

    {
        id: 3,
        title: 'Continuous Learning',
        description: 
            `Actively expanding into backend & full-stack architecture`,
        icon: TbTopologyStar3,
        tags: [ 'Node.js', 'Express', 'SQL', 'Firebase Auth' ],
        summary: 'Full-Stack Evolution',
        iconColor: '#4749D5',
        iconBg: '#E1E0FE'
    },

    {
        id: 4,
        title: 'Tools & Workflow',
        description: 
            `Dev environment & deployment automation`,
        icon: LuWrench,
        tags: [ 'Git', 'Github', 'VS Code', 'Vite', 'Netlify', 'Chrome DevTools' ],
        summary: 'Efficient Pipeline',
        iconColor: '#1A1B1E',
        iconBg: '#F1EDF0'
    },
]