//must upload images of projects done and import it here

export interface Project {
    id: number;
    title: string;
    year: string;
    description: string;
    image: string;
    tags: string[];
    liveDemo: string;
    github: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Pixel Parts",
        year: "2026",
        description: 
            `PC hardware e-commerce store with an interactive cart checkout drawer, 
            dynamic hardware spec filters, item count tracking, and persistent order totals.`,
        image: "",
        tags: ['React', 'Tailwind CSS', 'Cart State', 'FakeStore API'],
        liveDemo: 'https://pixelparts.netlify.app/',
        github: 'https://github.com/ryubex/pixel-parts'
    },

    {
        id: 2,
        title: "CineSearch",
        year: "2026",
        description: 
            `Interactive streaming discovery browser leveraging The Movie Database (TMDb) API. 
            Features live instant autocomplete search, dynamic genre tagging, rating cards, 
            and responsive hero banners.`,
        image: "",
        tags: ["REST API", "React", "TMDb API", "Tailwind CSS"],
        liveDemo: 'pixelparts.netlify.app',
        github: 'https://github.com/ryubex/cinesearch'
    }
]