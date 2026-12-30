import { Box, Typography, Button, Collapse } from '@mui/material'
import { useState } from 'react'

type Project = {
    title: string
    description: string
    image: string
    technologies: {
        label: string
        items: string
    }[]
    features: string[]
    demo: string
    source: string
}

type ProjectCardProps = {
    project: Project
} 

function ProjectCard({ project }: ProjectCardProps) {

    const [expanded, setExpanded] = useState(false)

    return(
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: '1fr',
                    md: 'minmax(0, 1.1fr) minmax(0, 1.4fr)'
                },
                gap: {
                    xs: 3,
                    md: 4
                },
                alignItems: 'start'
            }}
        >
            {/* Project Image */}
            <Box
                sx={{
                    width: '100%',
                    height: {
                        xs: 190,
                        md: 200
                    },
                    border: '1px solid #d8dee9',
                    overflow: 'hidden',
                    backgroundColor: '#fff'
                }}
            >
                <Box
                    component= 'img'
                    src= { project.image }
                    alt= { `${project.title} screensho` }
                    sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </Box>

            {/* Project Details */}
            <Box>
                <Typography
                    variant= 'h4'
                    sx={{
                        fontSize: {
                            xs: '1.5rem',
                            md: '1.75rem'
                        },
                        fontWeight: 600,
                        mb: 0.5
                    }}
                >
                    { project.title }
                </Typography>

                <Typography
                    sx={{
                        fontSize: '1rem',
                        lineHeight: 1.7,
                        mb: 2
                    }}
                >
                    { project.description }
                </Typography>

                {/* Technology Stack */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: `repeat(${project.technologies.length}, minmax(0, 1fr))`,
                        borderTop: '2px solid #315dcc',
                        mt: 2,
                        mb: 2
                    }}
                >
                    {project.technologies.map((tech, index) => (
                        <Box
                            key= { tech.label }
                            sx={{
                                position: 'relative',
                                pt: 2
                            }}
                        >
                            {/* Timeline Marker */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: -7,
                                    left: 0,
                                    width: 14,
                                    height: 14,
                                    backgroundColor: index === 1 ? '#315dcc' : '#f5f7fa',
                                    border: '2px solid #315dcc'
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: '0.8rem',
                                    color: '#64748b'
                                }}
                            >
                                { tech.label }
                            </Typography>

                            <Typography
                                sx={{
                                    fontSize: '0.9rem',
                                    fontWeight: 600,
                                    lineHeight: 1.4
                                }}
                            >
                                { tech.items }
                            </Typography>
                        </Box>
                    ))}
                </Box>

                {/* Features Toggle */}
                <Button
                    onClick= {() => setExpanded(!expanded)}
                    aria-expanded= {expanded}
                    disableRipple
                    sx={{
                        p: 0,
                        minWidth: 0,
                        color: '#64748b',
                        textTransform: 'none',
                        fontSize: '0.95rem',
                        fontWeight: 400,
                        '&:hover': {
                            backgroundColor: 'transparent'
                        }
                    }}
                >
                    Features {expanded ? '−' : '+'}
                </Button>

                {/* Expandable Features List */}
                <Collapse in= { expanded } timeout= { 350 } unmountOnExit>
                    <Box
                        component= 'ul'
                        sx={{
                            pl: 2.5,
                            mt: 1,
                            mb: 2,
                            color: '#172033',
                            listStyleType: 'disc',
                            '& li': {
                                pl: 0.25,
                                mb: 0.5,
                                fontSize: '0.95rem',
                                lineHeight: 1.5
                            }
                        }}
                    >
                        {project.features.map((feature, index) => (
                            <Box
                                component= 'li'
                                key= { index }
                            >
                                { feature }
                            </Box>
                        ))}
                    </Box>
                </Collapse>

                {/* Project Links */}
                <Box
                    sx={{
                        display: 'flex',
                        gap: 3,
                        flexWrap: 'wrap'
                    }}
                >
                    <Typography
                        component= 'a'
                        href= { project.demo }
                        target= '_blank'
                        rel= 'noopener noreferrer'
                        sx={{
                            color: '#315dcc',
                            textDecoration: 'underline',
                            textUnderlineOffset: '4px',
                            fontWeight: 500
                        }}
                    >
                        Live Demo →
                    </Typography>

                    <Typography
                        component= 'a'
                        href= { project.source }
                        target= '_blank'
                        rel= 'noopener noreferrer'
                        sx={{
                            color: '#315dcc',
                            textDecoration: 'underline',
                            textUnderlineOffset: '4px',
                            fontWeight: 500
                        }}
                    >
                        Source Code →
                    </Typography>
                </Box>
            </Box>
        </Box>
    )
}

export default ProjectCard