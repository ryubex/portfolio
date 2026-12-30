import { Box, Typography, Button } from "@mui/material"

function NavBar() {

    const navLinks = ['Work', 'About', 'Tools', 'Contact']

    return(
        <Box
            component= 'nav'
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 24px',
                backgroundColor: '#F4F6FB',
                position: 'sticky',
                top: 0,
                zIndex: 1100
            }}
        >
            {/* Logo and Name */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                    }}
                >
                    {[0, 1, 2].map((item) => (
                        <Box
                            key= {item}
                            sx={{
                                width: 10,
                                height: 10,
                                border: '2px solid #315acb',
                                backgroundColor: item === 1 ? '#315acb' : 'transparent'
                            }}
                        />
                    ))}
                </Box>

                <Typography
                    sx={{
                        fontWeight: 700,
                        color: '#191e29'
                    }}
                >
                    Christopher John Let
                </Typography>
            </Box>

            {/* Navigation Links */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4
                }}
            >
                {navLinks.map((link, index) => (
                    <Button
                        key= {link}
                        sx={{
                            color: '#252b38',
                            textTransform: 'none', 
                            fontSize: '16px',
                            fontWeight: 400,
                            minWidth: 'auto',
                            padding: 0,
                            borderRadius: 0,
                            borderBottom: 
                                index === 0 ? '2px solid #315acb'
                                : '2px solid transparent',
                            '&:hover': {
                                color: '315acb',
                                backgroundColor: 'transparent'
                            }
                        }}
                    >
                        {link}
                    </Button>
                ))}

                <Button
                    sx={{
                        color: '#596579',
                        textTransform: 'none',
                        fontSize: '16px',
                        minWidth: 'auto',
                        padding: 0
                    }}
                >
                    Dark
                </Button>
            </Box>
        </Box>
    )
}

export default NavBar