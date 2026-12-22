import { MdTerminal } from "react-icons/md";

import { Box, IconButton, Typography } from "@mui/material"

function ProfileCard() {

    return (

        <Box
            sx={{
                position: 'relative',
                width: '100%',
                height: {
                    xs: 280,
                    md: 380,
                    lg: 400
                },
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: '0 8px 20px rgba(0,0,0,0.12)'
            }}
        >

            {/* Background Image */}
            <Box
                component= 'img'
                src= '/images/setup.jpg'
                alt= 'Developer workspace'
                sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center'
                }}            
            />

            {/* Gradient Overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 
                        `linear-gradient(to top, rgba(0,0,0,0.8),
                        rgba (0,0,0,0.1) 50%,
                        transparent`,
                }}
            />

            {/* Profile Information */}
            <Box
                sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    p: 2,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between'
                }}
            >

                <Box>
                    <Typography
                        sx={{
                            fontSize: {
                                xs: 16,
                                md: 19
                            },
                            fontWeight: 700,
                            color: '#fff'
                        }}
                    >
                        Christopher John Let
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: {
                                xs: 12,
                                md: 14
                            },
                            color: 'rgba(255,255,255,0.9)'
                        }}
                    >
                        Pasig / Metro Manila, Philippines
                    </Typography>
                </Box>

                <IconButton
                    aria-label= 'View profile'
                    sx={{
                        width: 46,
                        height: 46,
                        bgcolor: '#0866cc',
                        color: '#fff',
                        '&:hover': {
                            bgcolor: '#004da8',
                            transform: 'translateY(-3px)'
                        }
                    }}
                >
                    <MdTerminal fontSize= 'small' />
                </IconButton>

            </Box>

        </Box>
    )

}

export default ProfileCard