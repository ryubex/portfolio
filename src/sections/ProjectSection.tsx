import { Box, Typography } from '@mui/material'

function ProjectSection() {
    return(
        <Box
            component= 'section'
            sx={{
                display: 'flex',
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
            <Typography>
                Projects
            </Typography>
        </Box>
    )
}

export default ProjectSection