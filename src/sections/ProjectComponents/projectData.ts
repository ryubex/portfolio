const projects = [
    {
        title: 'Pixel Parts',
        description:
            `A computer parts store with product browsing, a shopping cart,
            and sign-in by account or Google.`,
        image: '/images/pixelparts.png',
        technologies: [
            {
                label: 'Data',
                items: 'Fake Store API'
            },
            {
                label: 'Interface',
                items:  'React, JavaScript, CSS'
            },
            {
                label: 'Services',
                items: 'Firebase Auth, Netlify'
            }
        ],
        features: [
            'Product browsing with Fake Store API',
            'Shopping cart',
            'Firebase sign-in Google OAuth',
            'User registration',
            'Responsive interface'
        ],
        demo: '',
        source: ''
    },

    {
        title: 'CineSearch',
        description:
            `A movie discovery app for searching films and viewing its details and
            posters, with loading and error states.`,
        image: '/images/cinesearch.png',
        technologies: [
            {
                label: 'Data',
                items: 'TMDB API'
            },
            {
                label: 'Interface',
                items:  'React, TypeScript'
            },
            {
                label: 'Styling',
                items: 'Tailwind CSS'
            }
        ],
        features: [
            'Movie search',
            'TMDB REST API details and posters',
            'Reusable React and TypeScript components',
            'Loading and error states',
            'Responsive inteface'
        ],
        demo: '',
        source: ''
    }
]

export default projects