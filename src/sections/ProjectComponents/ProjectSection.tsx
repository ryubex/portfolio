import { Box, Typography } from '@mui/material'
import ProjectCard from './ProjectCard'
import projects from './projectData'

function ProjectSection() {
    return(
        <Box
            component= 'section'
            sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: '1fr',
                    md: 'minmax(180px, 0.8fr) minmax(0, 2.2fr)'
                },
                columnGap: {
                    xs: 4,
                    md: 6
                },
                minHeight: {
                    xs: 'calc(100svh - 64px)',
                    md: 'calc(100svh - 80px)'
                },
                px: {
                    xs: 3,
                    md: 6
                },
                py: {
                    xs: 8,
                    md: 6
                }
            }}
        >
            {/* Left Column */}
            <Box>
                <Typography
                    sx={{
                        fontSize: '1.1rem',
                        fontWeight: 600
                    }}
                >
                    Projects
                </Typography>
            </Box>
            
            {/* Right Column */}
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: {
                        xs: 6,
                        md: 7
                    }
                }}
            >
                {projects.map((project) => (
                    <ProjectCard
                        key= { project.title }
                        project= { project }
                    />
                ))}
            </Box>
        </Box>
    )
}

export default ProjectSection