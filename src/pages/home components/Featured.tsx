import { Box, Button, Typography } from "@mui/material";

function Featured() {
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
                    xs: 5,
                    md: 8
                }
            }}
        >

            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1400px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    gap: '3',
                    borderRadius: '16px',
                    py: 4,
                }}
            >

                {/* Featured Projects Header */} 
                <Typography
                    component= 'h2'
                    sx={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: {
                            xs: '32px',
                            sm: '38px',
                            md: '44px'
                        },
                        fontWeight: 700,
                        lineHeight: 1.1,
                        letterSpacing: '-1.5px',
                        color: '#1B1B1E',
                        mb: 1
                    }}
                >
                    Featured Projects
                </Typography>

                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        gap: 2,
                        height: '100%'
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '18px',
                            lineHeight: 1.7,
                            color: '#47464A',
                            maxWidth: '630px'
                        }}
                    >
                        Deep dive into real-world applications featuring responsive layouts,
                        cart state machines, and real-time movie API queries.
                    </Typography>

                    <Button
                        sx={{
                            flexShrink: 0,
                            whiteSpace: 'nowrap',
                            mb: 0.5,
                            color: '#005AC2'
                        }}
                    >
                        Explore all projects →
                    </Button>
                </Box>
            </Box>
        </Box>

        
    )
}

export default Featured