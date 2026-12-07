import LaunchIcon from "@mui/icons-material/Launch"
import CodeIcon from "@mui/icons-material/Code"
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined"

import { Box, Typography, Stack, Button, Chip, Divider } from "@mui/material"

import type { Project } from "../data/projectsData"

interface ProjectCardProps {
    project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
    return(
        <Box
            sx={{
                bgcolor: '#FFFFFF',
                borderRadius: 3,
                p: {
                    xs: 2,
                    md: 2.5
                },
                border: '1px solid #F0EDF2',
                display: 'flex',
                flexDirection: 'column'
            }}
        >
            {/* Project Screenshot */}
            <Box
                component= 'img'
                src= {project.image}
                alt= {`${project.title} screenshot`}
                sx={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    objectFit: 'cover',
                    borderRadius: 2,
                    mb: 2
                }}
            />

            {/* Project Title */}
            <Typography variant='h5' fontWeight={600}>
                {project.title}
            </Typography>

            {/* Description */}
            <Typography
                sx={{
                    mt: 1,
                    color: '#34445C',
                    lineHeight: 1.6
                }}
            >
                {project.description}
            </Typography>

            {/* Engineering Features */}
            <Box sx={{ mt: 2.5 }}>
                <Typography
                    sx={{
                        fontSize: 12,
                        letterSpacing: 1,
                        color: '#718096',
                        mb: 1
                    }}
                >
                    KEY ENGINEERING FEATURES
                </Typography>

                <Stack spacing={0.8}>
                    {project.features.map((feature, index) => (
                        <Stack
                            key= { index }
                            direction= 'row'
                            spacing= { 1 }
                            sx={{ alignItems: 'flex-start' }}
                        >
                            <CheckCircleOutlineIcon
                                sx={{
                                    fontSize: 16,
                                    color: '#0066FF',
                                    mt: 0.4
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: 13,
                                    color: '#34445C',
                                    lineHeight: 1.5
                                }}
                            >
                                {feature}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Box>

            {/* Technology Stack */}
            <Stack               
                useFlexGap
                sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    gap: 0.7,
                    mt: 2.5
                }}
            >
                {project.technologies.map((tech) => (
                    <Chip
                        key= { tech }
                        label= { tech }
                        size= 'small'
                        sx={{
                            fontSize: 10,
                            height: 23,
                            bgcolor: '#F0EDF2',
                            color: '#536078'
                        }}
                    />
                ))}
            </Stack>

            {/* Action Buttons */}
            <Divider sx={{ my: 2 }} />

            <Stack
                direction= 'row'
                useFlexGap
                sx={{
                    flexWrap: 'wrap',
                    gap: 1
                }}
            >
                <Button
                    variant= 'contained'
                    size= 'small'
                    endIcon= { <LaunchIcon /> }
                    href= { project.liveUrl || undefined }
                    target= '_blank'
                    disabled= { !project.liveUrl }
                    sx={{
                        borderRadius: 5,
                        bgcolor: '#303033',
                        textTransform: 'none',
                        fontSize: 11,
                        '&:hover': {
                            bgcolor: '#444448'
                        }
                    }}
                >
                    View Project / Live Demo
                </Button>

                <Button
                    variant= 'outlined'
                    size= 'small'
                    startIcon= { <CodeIcon /> }
                    href= { project.sourceUrl || undefined }
                    target= '_blank'
                    disabled= { !project.sourceUrl }
                    sx={{
                        borderRadius: 5,
                        border: 'none',
                        bgcolor: '#F0EDF2',
                        color: '#303033',
                        textTransform: 'none',
                        fontSize: 11
                    }}
                >
                    View Source Code
                </Button>
            </Stack>
        </Box>
    )
}

export default ProjectCard