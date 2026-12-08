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
                },
                gap: 10
            }}
        >

            <Box
                sx={{
                    width: "100%",
                    boxSizing: "border-box",
                    display: 'flex',
                    flexDirection: 'row',
                    gap: 3,
                    px: {
                        xs: 2,
                        sm: 3
                    },
                }}
            >
            </Box>

                {/* Left Header */}
                <Box>

                    {/* Chip Placement */}
                    <Box>
                        <Chip
                            label= "LET'S CONECT"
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

                        <Typography>
                            //INQUIRIES & COLLABORATION
                        </Typography>
                    </Box>

                    <Typography>
                        Get In Touch
                    </Typography>

                    <Typography>
                        Whether you have an opportunity, a question, want to collaborate
                        on a front-end project, or just want to say hi —— I'd love to 
                        hear from you!
                    </Typography>
                </Box>

                {/* Right Header */}
                <Box>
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
                        <Box
                            sx={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%"
                            }}
                        />

                        {/* change this to clock icon 
                        <MdTerminal /> */}
        
                        <Typography
                            sx={{
                            fontSize: 14,
                            fontFamily: 'var(--font-sub)',
                            color: "#45404A",
                            whiteSpace: "nowrap",
                            letterSpacing: "0.1em"
                            }}
                        > 
                            Response latency: &lt; 25h
                        </Typography>
                    </Box>
                </Box>
        </Box>
    )
}

export default ContactHeader