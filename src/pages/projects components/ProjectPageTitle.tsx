import { Box, Typography } from "@mui/material"

function ProjectPageTitle() {

    return (
        <Box
            component= 'section'
            sx={{
                width: '100%',
                minHeight: {
                    xs: 'auto',
                    md: 'auto'
                },
                display: 'flex',
                alignItems: {
                    xs: 'center',
                    md: "flex-start"
                },
                justifyContent: 'center',
                px: {
                    xs: 3,
                    sm: 5,
                    md: 8
                },
                pt: {
                    xs: 2,
                    md: 6
                },
                pb: {
                    xs: 3,
                    md: 6
                }
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1400px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    borderRadius: '16px',
                }}
            >

                {/* Title */}
                <Typography
                    component="h2"
                    sx={{
                        fontFamily: "var(--font-heading)",
                        fontSize: {
                            xs: "32px",
                            sm: "38px",
                            md: "48px"
                        },
                        fontWeight: 600,
                        lineHeight: 1.1,
                        letterSpacing: "-1.5px",
                        color: "#1B1B1E",
                        mb: 1
                    }}
                >
                    Featured Work & Projects
                </Typography>

                {/* Subtitle */}
                <Typography
                    component= 'p'
                    sx={{
                        fontFamily: 'var(--font-body)',
                        fontSize: {
                            xs: '16px',
                            md: '20px'
                        },
                        color: '#47464A',
                        maxWidth: '65%'
                    }}
                >
                    A delicate collection of web applications demonstrating front-end engineering,
                    reponsive interfaces, state management, and real-world API integrations.
                </Typography>
            </Box>
        </Box>
    )
}

export default ProjectPageTitle