import { Box, Typography, Button, Chip } from "@mui/material";
import Stack from '@mui/material/Stack'
import { NavLink } from "react-router-dom";

import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import MailOutlineIcon from '@mui/icons-material/MailOutlined'
import CodeIcon from '@mui/icons-material/Code'
import { MdOutlineVerified } from "react-icons/md"

function HeroContent() {

    return (
        <Box
            component='section'
            sx={{
                width: '100%',
                display: 'flex',
                alignItems: 'center'
            }}
        >

            <Box
                sx={{
                    width: '100%',
                    maxWidth: '680px'
                }}
            >

                {/* Availability Badge */}
                <Chip
                    label="Open to full-time roles and select freelance projects"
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
                        mb: 2,
                        bgcolor: "#F1EDF1",
                        borderRadius: "999px",
                        width: "fit-content",
                        fontSize: 15,
                        fontFamily: 'var(--font-sub)',
                        color: "#45404A",
                        whiteSpace: "nowrap",
                        letterSpacing: "0.1em"
                    }}
                />

                {/* Course */}
                <Typography
                    sx={{
                        color: '#005AC2',
                        fontFamily: 'var(--font-sub)',
                        fontSize: '16px',
                        fontWeight: 600,
                        letterSpacing: '0.8px',
                        mb: 1
                    }}
                >
                    COMPUTER ENGINEERING GRADUATE
                </Typography>

                {/* Main Heading */}
                <Typography
                    component= 'h1'
                    sx={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: {
                            xs: '42px',
                            sm: '54px',
                            md: '64px'
                        },
                        fontWeight: 700,
                        lineHeight: 1.05,
                        letterSpacing: '-2.5px',
                        color: '#1B1B1E',
                        mb: 1
                    }}
                >
                    Front-End Developer
                </Typography>

                {/* Subtitle */}
                <Typography
                    sx={{
                        fontFamily: 'var(--font-body)',
                        fontSize: {
                            xs: '22px',
                            md: '28px'
                        },
                        fontWeight: 400, 
                        lineHeight: 1.3,
                        color: '#47464A',
                        mb: 2
                    }}
                >
                    Crafting responsive, resilient & user-friendly web experiences.
                </Typography>

                {/* Description */}
                <Typography
                    sx={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '20px',
                        lineHeight: 1.6,
                        color: '#47464A',
                        maxWidth: '650px',
                        mb: 2.5
                    }}
                >
                    Passionate about transforming architectural design and
                    technical precision into clean, responsive, and functional
                    interfaces powered by modern component systems and web
                    standards.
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
                        to= '/projects'
                        variant= "contained"
                        endIcon= {<ArrowForwardIcon />}
                        sx={{
                            bgcolor: '#303033',
                            color: 'FFFFFE',
                            px: 3,
                            py: 1.6,
                            borderRadius: '12px',
                            fontFamily: 'var(--font-body)',
                            fontSize: '16px',
                            fontWeight: 600,
                            textTransform: 'none',
                            boxShadow: 'none',
                            '&:hover': {
                                bgcolor: '#44444A',
                                boxShadow: 'none'
                            }
                        }}
                    >
                        View My Projects
                    </Button>

                    <Button
                        component= {NavLink}
                        to= 'contact'
                        variant= "contained"
                        startIcon={<MailOutlineIcon />}
                        sx={{
                            bgcolor: '#FFFFFE',
                            color: '#1B1B1E',
                            px: 3,
                            py: 1.6,
                            borderRadius: '12px',
                            fontFamily: 'var(--font-body)',
                            fontSize: '16px',
                            fontWeight: 500,
                            textTransform: 'none',
                            boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                            '&:hover': {
                                bgcolor: '#F2F2F5',
                                boxShadow: '0 2px 5px rgba(0,0,0,0.08)'
                            }
                        }}
                    >
                        Get In Touch
                    </Button>
                </Stack>

                {/* Credentials */}
                <Stack
                    direction= 'row'
                    spacing= {2}
                    useFlexGap
                    sx={{ alignItems: 'center', flexWrap: 'wrap', mt: 3.5 }}
                >

                    <Stack direction= 'row' spacing= {0.8} sx={{ alignItems: 'center' }}>

                        <MdOutlineVerified size= {19} color= '#008399'/>

                        <Typography style={{ fontSize: '14px', color: '#474646' }}>
                            B.S. Computer Engineering
                        </Typography>
                    </Stack>

                    <Box 
                        sx={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            bgcolor: '#ACAAAE'
                        }}
                    />

                    <Stack direction= 'row' spacing={0.8} sx={{ alignItems: 'center' }}>
                        <CodeIcon 
                            sx={{ fontSize: 16, color: '#008399' }}
                        />

                        <Typography style={{ fontSize: '12px', color: '#474646' }}>
                            Full Component Lifecycle
                        </Typography>
                    </Stack>

                </Stack>

            </Box>

        </Box>
    )

}

export default HeroContent

