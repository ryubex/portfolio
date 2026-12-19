import { Box, Typography, Stack, Chip, Button } from "@mui/material"
import { BiSend } from "react-icons/bi"
import { BsPerson } from "react-icons/bs"
import { NavLink } from "react-router-dom"


function Fifth() {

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
                    gap: 3,
                    bgcolor: '#F6F3F6',
                    borderRadius: '16px',
                    px: 4,
                    py: 4,
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >

                {/* Blue gradient circle bg */}
                <Box
                    sx={{
                        position: 'absolute',
                        width: {
                            xs: 400,
                            md: 750
                        },
                        height: {
                            xs: 400,
                            md: 750
                        },
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(137, 158, 255, 0.30) 0%, rgba(137, 158, 255, 0.15) 40%, transparent 75%)',
                        filter: 'blur(40px)',

                        // Bottom-right positioning
                        right: -180,
                        bottom: -350,

                        pointerEvents: 'none',
                        zIndex: 0
                    }}
                />

                {/* Availability Badge */}
                <Chip
                    label="Open to Full-time, Junior & Associate Roles"
                    size='small'
                    icon={
                        <Box 
                            sx={{
                                width: 9,
                                height: 9,
                                borderRadius: '50%',
                                bgcolor: '#087985'
                            }}
                        />
                    }
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        px: 2,
                        py: 1,
                        bgcolor: "#F1EDF1",
                        borderRadius: "999px",
                        width: "fit-content",
                        fontSize: 16,
                        fontFamily: 'var(--font-sub)',
                        color: "#45404A",
                        whiteSpace: "nowrap",
                        letterSpacing: "0.05em",
                        position: 'relative',
                        zIndex: 1
                    }}
                />

                {/* Fifth Header */}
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
                        maxWidth: 770,
                        letterSpacing: "-1.5px",
                        color: "#1B1B1E",
                        position: 'relative',
                        zIndex: 1
                    }}
                >
                    Looking for a dedicated junior engineer ready
                    to ship code from day one?
                </Typography>

                <Typography
                    sx={{
                        fontFamily: 'var(--font-body)',
                        fontSize: {
                            xs: "16px",
                            sm: "19px",
                            md: "22px"
                        },
                        lineHeight: 1.1,
                        maxWidth: 700,
                        color: '#47464A',
                        position: 'relative',
                        zIndex: 1
                    }}
                >
                    I am enthusiastic about joining forward-thinking development teams where I can
                    contribute to production features, learn best practices, and build impactful software.
                </Typography>

                {/* Action Buttons */}
                <Stack
                    direction= "row"
                    spacing= {1.2}
                    useFlexGap
                    sx={{ flexWrap: 'wrap'}}
                >
                    <Button
                        component= {NavLink}
                        to= '/contact'
                        variant= "contained"
                        startIcon= {<BiSend />}
                        sx={{
                            bgcolor: '#303033',
                            color: 'FFFFFE',
                            px: 3,
                            py: 1.6,
                            borderRadius: '12px',
                            fontFamily: 'var(--font-body)',
                            fontSize: '14px',
                            fontWeight: 600,
                            textTransform: 'none',
                            boxShadow: 'none',
                            '&:hover': {
                                bgcolor: '#44444A',
                                boxShadow: 'none'
                            },
                            position: 'relative',
                            zIndex: 1
                        }}
                    >
                        Send Message
                    </Button>

                    <Button
                        component= {NavLink}
                        to= '/about'
                        variant= "contained"
                        endIcon={<BsPerson />}
                        sx={{
                            bgcolor: '#FFFFFE',
                            color: '#1B1B1E',
                            px: 3,
                            py: 1.6,
                            borderRadius: '12px',
                            fontFamily: 'var(--font-body)',
                            fontSize: '14px',
                            fontWeight: 500,
                            textTransform: 'none',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                            '&:hover': {
                                bgcolor: '#F2F2F5',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.08)'
                            },
                            position: 'relative',
                            zIndex: 1
                        }}
                    >
                        Read Full Background
                    </Button>
                </Stack>

            </Box>
        </Box>

    )
}

export default Fifth