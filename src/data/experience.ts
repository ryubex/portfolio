
export interface Education {
    degree: string;
    institution: string;
    graduationDate: string;
    description: string;
    coursework: string[];
    takeaway: string;
}

export interface Experience {
    title: string;
    department: string;
    date: string;
    type: string;
    achievements: string[];
    takeaway: string;
}

export const education: Education = {
    degree: 'Bachelor of Science in Computer Engineering',
    institution: 'Rizal Technological University',
    graduationDate: 'Graduated July 2025',
    description: `Equipped with a solid balance between software architecture 
        and computer hardware systems. Trained in structured problem solving, 
        digital logic design, algorithmic efficiency, and scalable component structuring.`,
    coursework: [
        'Software Development',
        'Computer Architecture',
        'Data Structures & Algorithms',
        'Embedded Systems',
        'Microcontroller Applications'
    ],
    takeaway: `The engineering curriculum fostered a deep understanding of computational models, 
        enabling swift troubleshooting of web applications down to hardware utilization.`
}

export const experiences: Experience[] = [
    {
        title: 'Junior Research & Development Engineer',
        department: 'R&D Engineering Department - Intern',
        date: 'Jan 2025 - Mar 2025',
        type: 'Internship Experience',
        achievements: [
            `Assisted in actively diagnosing and debugging complex software and 
            hardware integration bottlenecks during robotics prototyping.`,

            `Collaborated with cross-functional engineers to troubleshoot 
            firmware-software communication protocols and data serialization.`,

            `Conducted structured system reliability tests, logging anomalies, 
            verifying reproducible bugs, and refining telemetry routines`
        ],
        takeaway: 'Precision in integration & edge testing'
    }
]