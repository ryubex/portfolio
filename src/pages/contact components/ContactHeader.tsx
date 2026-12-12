import { FaRegClock } from "react-icons/fa6"

import { Box, Typography, Chip } from "@mui/material"

function ContactHeader() {
    return(
        <Box
            sx={{
                width: "100%",
                boxShadow: "none",
                py: {
                    xs: 3,
                    sm: 4,
                    md: 5
                }
            }}
        >

            <Box
                sx={{
                    width: "100%",
                    boxSizing: "border-box",
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    px: {
                        xs: 2,
                        sm: 3
                    }
                }}
            >
                {/* Left Header */}
                <Box
                    sx={{
                        width: "70%",
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2
                    }}
                >
                    {/* Chip Placement */}
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 1
                        }}
                    >
                        <Chip
                            label= "LET'S CONECT"
                            size= 'medium'
                            icon= {
                                <Box
                                    sx={{
                                        width: 9,
                                        height: 9,
                                        borderRadius: '50%',
                                        bgcolor: '#005AC2'
                                    }}
                                />
                            } 

                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 1,
                                px: 2,
                                bgcolor: '#F1EDF1',
                                borderRadius: '999px',
                                fontSize: 15,
                                fontFamily: 'var(--font-sub)',
                                color: '#005AC2',
                                whiteSpace: 'nowrap',
                                letterSpacing: '0.1em'
                            }}
                        />

                        <Typography
                            sx={{
                                fontSize: 16,
                                fontFamily: 'var(--font-sub)',
                                color: "#45404A",
                                letterSpacing: "0.05em"
                            }}
                        >
                            //INQUIRIES & COLLABORATION
                        </Typography>
                    </Box>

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
                            color: "#1B1B1E"
                        }}
                    >
                        Get In Touch
                    </Typography>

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
                        Whether you have an opportunity, a question, want to collaborate
                        on a front-end project, or just want to say hi —— I'd love to 
                        hear from you!
                    </Typography>
                </Box>

                {/* Right Header */}
                <Box
                    sx={{
                        display: "flex",
                        alignSelf: 'flex-end'
                    }}    
                >
                    <Box
                        sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: 'flex-start',
                            gap: 1,
                            px: 1.75,
                            py: 0.75,
                            bgcolor: "#F1EDF1",
                            borderRadius: "999px",
                            width: "fit-content",
                        }}
                    >   
                        <FaRegClock />
        
                        <Typography
                            sx={{
                            fontSize: 14,
                            fontFamily: 'var(--font-sub)',
                            color: "#45404A",
                            whiteSpace: "nowrap",
                            letterSpacing: "0.1em"
                            }}
                        > 
                            Response latency: &lt; 24h
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default ContactHeader