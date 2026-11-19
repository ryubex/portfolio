import { Box, Stack, Typography } from "@mui/material"

function Philosophy() {
    return(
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
                    xs: 4,
                    md: 8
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
                    py: 4
                }}
            >

                {/* Header */}
                <Box>
                    <Typography
                        sx={{
                            color: '#005AC2',
                            fontFamily: 'var(--font-sub)',
                            fontSize: '14px',
                            fontWeight: 600,
                            letterSpacing: '0.6px',
                            lineHeight: 1.2
                        }}
                    >
                        ENGINEERING PHILOSOPHY
                    </Typography>    

                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: {
                                xs: "32px",
                                sm: "38px",
                                md: "44px"
                            },
                            fontWeight: 600,
                            lineHeight: 1.1,
                            letterSpacing: "-1.5px",
                            color: "#1B1B1E",
                            mb: 1
                        }}
                    >
                        CORE DISCIPLINES & FOCUS AREAS
                    </Typography>
                </Box>
  
            </Box> 
        </Box>   
    )
}

export default Philosophy