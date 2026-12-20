import { Box, Typography, Button, Chip, Stack } from "@mui/material"
import { NavLink } from "react-router-dom"

import { MdOutlineFileDownload, MdOutlineVerified } from "react-icons/md"
import { BiSend } from "react-icons/bi"


function Bio () {
    return (

        <Box
            component= 'section'
            sx={{
                width: '100%',
                display: 'flex',
                alignItems: 'center'
            }}
        >
            
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1000px'
                }}
            >

                {/* Availability Badge */}
                <Chip
                    label= 'Get to know me'
                    size= 'medium'
                    icon= {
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
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 2,
                        py: 1,
                        mb: 2,
                        bgcolor: '#F1EDF1',
                        borderRadius: '999px',
                        fontSize: 15,
                        fontFamily: 'var(--font-sub)',
                        color: '#45404A',
                        whiteSpace: 'nowrap',
                        letterSpacing: '0.1em'
                    }}
                />

                {/* Title */}
                <Typography
                    component= 'h1'
                    sx={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: {
                            xs: '42px',
                            sm: '56px',
                            md: '72px'
                        },
                        fontWeight: 630,
                        lineHeight: 1.05,
                        letterSpacing: '-2.8px',
                        color: '#1B1B1E',
                        mb: 3
                    }}
                >
                    Engineering Mindset,{' '}

                    <Box
                        component= 'span'
                        sx={{
                            color: '#005AC2'
                        }}
                    >
                        Front-End Craft.
                    </Box>
                </Typography>

                {/* Subtitle */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                
                    <Typography
                        component= 'p'
                        sx={{
                            fontFamily: 'var(--font-body)',
                            fontSize: {
                                xs: '16px',
                                md: '20px'
                            },
                            color: '#1B1B1E'
                        }}
                    >
                        I am{' '}
                        <Box component= 'span' sx={{ fontWeight: 600, color: '#111111'}}>
                            Christopher John Let,
                        </Box>
                        {' '} a Computer Engineering graduate from Rizal Technological University.
                        I build responsive web applications defined by clean typography,
                        balanced interfaces, and dependable functionality.
                    </Typography>

                    <Typography
                        component= 'p'
                        sx={{
                            fontFamily: 'var(--font-body)',
                            fontSize: {
                                xs: '16px',
                                md: '20px'
                            },
                            color: '#47464A'
                        }}
                    >
                        Bridging low-level hardware diagnostics with high-level user interface
                        engineering. I have hands-on experience organizing statem components, and
                        design systems using{' '}
                        <Box component= 'span' sx={{ fontWeight: 600, color: '#111111'}}>
                            React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS,
                        </Box>
                        {' '} and robust API integration pipelines.
                    </Typography>

                    <Typography
                        component= 'p'
                        sx={{
                            fontFamily: 'var(--font-body)',
                            fontSize: {
                                xs: '16px',
                                md: '20px'
                            },
                            color: '#47464A'
                        }}
                    >
                        I am continuously expanding my repertoire toward back-end frameworks,
                        distributed databases, authentication mechanisms, and full-stack software
                        architecture.
                    </Typography>

                    {/* Action Buttons */}
                    <Box 
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between'
                        }}
                    >

                        <Stack
                            direction= "row"
                            spacing= {1.2}
                            useFlexGap
                            sx={{ flexWrap: 'wrap'}}
                        >
                            <Button
                                component= 'a'
                                href= '/RESUME%20LET.pdf'
                                download= 'RESUME LET.pdf'
                                variant= "contained"
                                startIcon= {<MdOutlineFileDownload />}
                                sx={{
                                    bgcolor: '#303033',
                                    color: '#FFFFFE',
                                    px: 3.5,
                                    py: 1.8,
                                    borderRadius: '12px',
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '16px',
                                    fontWeight: 450,
                                    textTransform: 'none',
                                    boxShadow: 'none',
                                    '&:hover': {
                                        bgcolor: '#44444A',
                                        boxShadow: 'none'
                                    }
                                }}
                            >
                                Download Resume
                            </Button>

                            <Button
                                component= {NavLink}
                                to= '/contact'
                                variant= "contained"
                                startIcon={<BiSend />}
                                sx={{
                                    bgcolor: '#FFFFFE',
                                    color: '#1B1B1E',
                                    px: 3.5,
                                    py: 1.8,
                                    borderRadius: '12px',
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '16px',
                                    fontWeight: 450,
                                    textTransform: 'none',
                                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                                    '&:hover': {
                                        bgcolor: '#F2F2F5',
                                        boxShadow: '0 2px 5px rgba(0,0,0,0.08)'
                                    }
                                }}
                            >
                                Contact Me
                            </Button>
                        </Stack>

                        {/* Credential */}
                        <Stack 
                            direction= 'row' 
                            spacing= {0.8} 
                            sx={{
                                px: 2, 
                                alignItems: 'center',
                                bgcolor: '#F7F3F7',
                                borderRadius: '12px'
                            }}
                        >
                            <MdOutlineVerified size= {19} color= '#008399'/>

                            <Typography style={{ fontSize: '14px', color: '#474646' }}>
                                B.S. Computer Engineering 2025
                            </Typography>
                        </Stack>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default Bio