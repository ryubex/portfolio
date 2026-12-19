import { MdTerminal, MdOutlineMail, MdOutlineShare } from "react-icons/md";

import { Box, Typography, Stack, Button, Chip } from "@mui/material";
import { NavLink } from "react-router-dom";

function Footer() {
    return (
        <Box
            sx={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                boxShadow: 'none',
                py: { 
                    xs: 3, 
                    sm: 4, 
                    md: 5 
                }
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    boxSizing: 'border-box',

                    px: {
                        xs: 2,
                        sm: 3
                    },

                    display: 'flex',
                    flexDirection: {
                        xs: 'column',
                        md: 'row'
                    },
                    justifyContent: 'space-between',
                    alignItems: {
                        xs: 'flex-start',
                        md: 'center'
                    },
                    gap: {
                        xs: 3,
                        md: 2
                    }
                }}
            >

                {/* Left Footer */}
                <Box
                    sx={{
                        width: { 
                            xs: '100%', 
                            md: 'auto' 
                        }
                    }}
                >
                    {/* Name & Chip */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: 1.5,
                            mb: 0.5,
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: {
                                    xs: "18px",
                                    sm: "21px",
                                    md: "24px"
                                },
                                fontWeight: 600,
                                lineHeight: 1.1,
                            }}
                        >
                            Christopher John Let
                        </Typography>

                        <Chip
                            label="Frontend Engineer"
                            size="small"
                            sx={{
                                bgcolor: "#F1EDF1",
                                borderRadius: "999px",
                                width: "fit-content",
                                fontSize: 16,
                                fontFamily: 'var(--font-sub)',
                                color: "#45404A",
                                whiteSpace: "nowrap",
                                letterSpacing: "0.05em"
                            }}
                        />
                    </Box>

                    <Typography
                        sx={{
                            fontFamily: 'var(--font-body)',
                            fontSize: { 
                                xs: 16, 
                                sm: 17 
                            },
                            letterSpacing: '0.02em',
                            lineHeight: 1.5,
                            color: '#434755'
                        }}
                    >
                        © 2025 Christopher John Let. Crafted with precision & clean code.
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: 'var(--font-sub)',
                            fontSize: { 
                                xs: 13, 
                                sm: 14 
                            },
                            color: '#47464A'
                        }}
                    >
                        Built with React, TypeScript, Tailwind CSS, & MUI
                    </Typography>
                </Box>

                {/* Right Footer / Action Buttons */}
                <Stack
                    direction="row"
                    spacing={1.2}
                    useFlexGap
                    sx={{
                        width: { 
                            xs: '100%', 
                            md: 'auto' 
                        },
                        flexWrap: 'wrap',
                        justifyContent: {
                            xs: 'flex-start',
                            md: 'flex-end'
                        }
                    }}
                >
                    <Button
                        href= 'https://github.com/ryubex'
                        target= '_blank'
                        rel= 'noopener noreferrer'
                        startIcon={<MdTerminal />}
                        sx={{
                            flexShrink: 0,
                            whiteSpace: "nowrap",
                            color: '#434755'
                        }}
                    >
                        GitHub
                    </Button>

                    <Button
                        component= {NavLink}
                        to= '/contact'
                        startIcon={<MdOutlineMail />}
                        sx={{
                            flexShrink: 0,
                            whiteSpace: "nowrap",
                            color: '#434755'
                        }}
                    >
                        Email
                    </Button>

                    <Button  
                        href= 'https://www.linkedin.com/in/christopher-john-let-04302b283'                     
                        target= '_blank'
                        rel= 'noopener noreferrer'
                        startIcon={<MdOutlineShare />}
                        sx={{
                            flexShrink: 0,
                            whiteSpace: "nowrap",
                            color: '#434755'
                        }}
                    >
                        LinkedIn
                    </Button>
                </Stack>

            </Box>
        </Box>
    );
}

export default Footer;
