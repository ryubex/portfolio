import { Box, Typography, Button } from '@mui/material'

function HeroSection() {
    return (
        <Box
            component= 'section'
            sx={{
                minHeight: {
                    xs: 'calc(100svh - 64px)',
                    md: 'calc(100svh - 80px)'
                },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: {
                    xs: 3,
                    sm: 5,
                    md: 8
                },
                py: {
                    xs: 8,
                    md: 6
                }
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '700px'
                }}
            >
                <Typography
                    component= 'h1'
                    sx={{
                        fontSize: {
                            xs: '2.5rem',
                            sm: '3.5rem',
                            md: '3.5rem'
                        },
                        fontWeight: 700,
                        lineHeight: 1.05,
                        letterSpacing: '-0.04em',
                        color: '#191d27',
                        mb: 2
                    }}
                >
                    Hi, I'm CJ.
                    <Box
                        component= 'span'
                        sx={{
                            display: 'block',
                            fontWeight: 400,
                            color: '#596579'
                        }}
                    >
                        I build responsive web apps,
                        mostly with React.
                    </Box>
                </Typography>

                <Typography
                    sx={{
                        maxWidth: '530px',
                        fontSize: '1.05rem',
                        lineHeight: 1.8,
                        color: '#191d27',
                        mb: 3.5
                    }}
                >
                    I'm an aspiring web developer and Computer Engineering
                    graduate. I like interfaces that are clean and practical to use.
                </Typography>

                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 3
                    }}
                >
                    <Button
                        href='#work'
                        sx={{
                            p: 0,
                            minWidth: 'auto',
                            color: '#315bd5',
                            textTransform: 'none',
                            fontSize: '1rem',
                            fontWeight: 500,
                            textDecoration: 'underline',
                            textUnderlineOffset: '5px',
                            '&:hover': {
                                backgroundColor: 'transparent',
                                color: '#193fae'
                            }
                        }}
                    >
                        See my work
                    </Button>

                    <Button
                        href='mailto:christopherlet213@gmail.com'
                        sx={{
                            p: 0,
                            minWidth: 'auto',
                            color: '#315bd5',
                            textTransform: 'none',
                            fontSize: '1rem',
                            fontWeight: 500,
                            textDecoration: 'underline',
                            textUnderlineOffset: '5px',
                            '&:hover': {
                                backgroundColor: 'transparent',
                                color: '#193fae'
                            }
                        }}
                    >
                        Email me
                    </Button>
                </Box>
            </Box>
        </Box>
        
    )
}

export default HeroSection