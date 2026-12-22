
export type ProjectCategory =
    | "React & TypeScript"
    | "E-Commerce"
    | "API & Auth"
    | "Upcoming Full-Stack";

export const categories = [
    'All Projects',
    'React & TypeScript',
    'E-Commerce',
    'API & Auth',
    'Upcoming Full-Stack'
] as const

export interface Project {
    id: number
    title: string
    description: string
    image: string
    categories: ProjectCategory[]
    features: string []
    technologies: string[]
    liveUrl?: string
    sourceUrl?: string
}

export const projects: Project[] = [
    {
        id: 1,
        title: 'Pixel-Parts',
        description: 
            `A computer parts e-commerce web application featuring product browsing,
            shopping cart functionality, and user authentication.`,
        image: '/images/pixelparts.png',
        categories: [
            'React & TypeScript',
            'E-Commerce',
            'API & Auth'
        ],
        features: [
            `Product browsing and real-time data retrieval using Fake Store API`,
            `Comprehensive shopping cart functionality with live subtotal calculation`,
            `Firebase Authentication & Google OAuth sign-in and registration flow`,
            `Dedicated Home, Store, Cart, and Secure Profile/Login views`,
            `Responsive, touch-optimized user interface across mobile and desktop`
        ],
        technologies: [
            `React`,
            `JavaScript`,
            `CSS`,
            `Firebase`,
            `Fake Store API`,
            `Netlify`
        ],
        liveUrl: 'https://pixelparts.netlify.app/',
        sourceUrl: 'https://github.com/ryubex/pixel-parts'
    },

    {
        id: 2,
        title: 'CineSearch',
        description: 
            `A responsive movie discovery application that allows users to search, 
            explore, and view detailed information about movies.`,
        image: '/images/cinesearch.png',
        categories: [
            'React & TypeScript',
            'API & Auth'
        ],
        features: [
            `Instant movie search functionality with throttled query debounce handling`,
            `Integrations with TMDB REST API for dynamic film data and high-resolution posters`,
            `Reusable, type-safe React and TypeScript component architecture`,
            `Graceful loading skeletons and resilient fallback error boundary states`,
            `Fluid responsive layout design optimized across mobile, tablet, and desktop`
        ],
        technologies: [
            `React`,
            `TypeScript`,
            `Tailwind CSS`,
            `TMDB API`,
            `REST Architecture`
        ],
        liveUrl: '',
        sourceUrl: 'https://github.com/ryubex/cinesearch'
    }
]