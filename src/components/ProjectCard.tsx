import { Box, Button, Typography } from "@mui/material";

import type { Project } from "../data/projects";



function ProjectCard({
    title,
    year,
    description,
    image,
    tags,
    liveDemo,
    github
}: Project) {

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '20px',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '1px solid #EEEAF0',
                height: '100%',
                transition: 'transform 0.3s ease',
                '&:hover': {    
                    transform: 'translateY(-5px)'
                }
            }}
        >
            {/* Project Image */}
            <Box
                component= 'img'
                src= {image}
                alt= {`${title} project screenshot`}
                sx={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                    display: 'block'
                }}
            />

            {/* Project Details */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                    p: 3,
                    gap: 1
                }}
            >

                {/* Title and Year */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >

                    <Typography
                        component= 'h3'
                        sx={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '30px',
                            fontWeight: 600,
                            lineHeight: 1.6,
                            color: '#1B1B1E'
                        }}
                    >
                        {title}
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: '15px',
                            color: '#777'
                        }}
                    >
                        {year}
                    </Typography>
                </Box>

                {/* Description */}
                <Typography
                    sx={{
                        maxWidth: '550px',
                        fontFamily: 'var(--font-body)',
                        fontSize: '19px',
                        lineHeight: 1.6,
                        color: '#47464A'
                    }}
                >
                    {description}
                </Typography>

                {/* Tags */}
                <Box
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 1
                    }}
                >
                    {tags.map((tag) => (
                        <Box
                            key= {tag}
                            sx={{
                                px: 1.5,
                                py: 0.5,
                                borderRadius: '20px',
                                backgroundColor: '#F0EDF2',
                                fontFamily: 'var(--font-sub)',
                                fontSize: '16px',
                                color: '#343139'
                            }}
                        >
                            {tag}
                        </Box>    
                    ))}
                </Box>

                {/* Buttons */}
                <Box
                    sx={{
                        display: 'flex',
                        gap: 1,
                        mt: 'auto',
                        pt: 3
                    }}
                >
                    <Button
                        component= 'a'
                        href= {liveDemo}
                        target= '_blank'
                        rel= 'noopener noreferrer'
                        sx={{
                            backgroundColor: '#F0EDF2',
                            color: '#1B1B1E',
                            textTransform: 'none',
                            fontSize: '16px',
                            '&:hover': {
                                backgroundColor: '#E5E0E9'
                            }
                        }}
                    >
                        ◉ Live Demo
                    </Button>

                    <Button
                        component= 'a'
                        href= {github}
                        target= '_blank'
                        rel= 'noopener noreferrer'
                        sx={{
                            backgroundColor: "#F0EDF2",
                            color: "#1B1B1E",
                            textTransform: "none",
                            fontSize: '16px',
                            '&:hover': {
                                backgroundColor: '#E5E0E9'
                            }
                        }}
                    >
                        &lt;&gt; GitHub    
                    </Button>

                </Box>
                
            </Box>

            

        </Box>
    )
}

export default ProjectCard