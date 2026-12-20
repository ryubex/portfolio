import { Box, Typography, Stack, Button } from "@mui/material"
import { NavLink } from "react-router-dom"

import { BiMessageDetail } from "react-icons/bi"
import { BsArrowRight } from "react-icons/bs"

function Connect() {
    return (
        <Box
            sx={{
                width: "100%",
                py: { xs: 3, sm: 4, md: 5 },
                px: { xs: 1, sm: 2, md: 3 }
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 4,

                    background: `
                        radial-gradient(
                            circle at 92% 50%,
                            rgba(39, 78, 119, 0.55) 0%,
                            transparent 32%
                        ),
                        linear-gradient(
                            110deg,
                            #303033 0%,
                            #202023 65%,
                            #242832 100%
                        )
                    `,

                    borderRadius: "13px",
                    px: {
                        xs: 3,
                        sm: 4,
                        md: 5
                    },
                    py: {
                        xs: 4,
                        sm: 5,
                        md: 5.5
                    },

                    boxShadow: "0 8px 18px rgba(0,0,0,0.12)",

                    // Responsive layout
                    flexDirection: {
                        xs: "column",
                        md: "row"
                    },
                    alignItems: {
                        xs: "flex-start",
                        md: "center"
                    }
                }}
            >

                {/* Left Content */}
                <Box
                    sx={{
                        position: "relative",
                        zIndex: 1,
                        flex: 1,
                        minWidth: 0
                    }}
                >

                    {/* Eyebrow Heading */}
                    <Typography
                        sx={{
                            fontFamily: "var(--font-sub)",
                            fontSize: "12px",
                            fontWeight: 500,
                            letterSpacing: "0.3px",
                            color: "#00D9FF",
                            mb: 1
                        }}
                    >
                        LET'S BUILD SOMETHING DURABLE
                    </Typography>

                    {/* Main Heading */}
                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: {
                                xs: "27px",
                                sm: "34px",
                                md: "38px"
                            },
                            fontWeight: 600,
                            lineHeight: 1.2,
                            maxWidth: "700px",
                            letterSpacing: "-1.2px",
                            color: "#FFFFFE",
                            mb: 1
                        }}
                    >
                        Interested in collaborating on a web
                        project or engineering challenge?
                    </Typography>

                    {/* Description */}
                    <Typography
                        sx={{
                            fontFamily: "var(--font-body)",
                            fontSize: {
                                xs: "15px",
                                sm: "17px",
                                md: "18px"
                            },
                            lineHeight: 1.4,
                            maxWidth: "700px",
                            color: "#E3E3E8"
                        }}
                    >
                        Whether you are looking for a dedicated front-end
                        engineer or a versatile technical contributor,
                        my inbox is open.
                    </Typography>

                </Box>

                {/* Right Action Buttons */}
                <Stack
                    direction="row"
                    spacing={1.2}
                    useFlexGap
                    sx={{
                        position: "relative",
                        zIndex: 1,
                        flexShrink: 0,
                        flexWrap: "wrap",

                        width: {
                            xs: "100%",
                            md: "auto"
                        },

                        justifyContent: {
                            xs: "flex-start",
                            md: "flex-end"
                        }
                    }}
                >

                    {/* Primary Button */}
                    <Button
                        component= {NavLink}
                        to= '/contact'
                        variant="contained"
                        startIcon={<BiMessageDetail />}
                        sx={{
                            bgcolor: "#FFFFFE",
                            color: "#202023",
                            px: 3,
                            py: 1.5,
                            borderRadius: "13px",
                            fontFamily: "var(--font-body)",
                            fontSize: "14px",
                            fontWeight: 500,
                            textTransform: "none",
                            whiteSpace: "nowrap",
                            boxShadow: "none",

                            "& .MuiButton-startIcon": {
                                color: "#0875E1"
                            },

                            "&:hover": {
                                bgcolor: "#F0F0F5",
                                boxShadow: "none"
                            }
                        }}
                    >
                        Start a Conversation
                    </Button>

                    {/* Secondary Button */}
                    <Button
                        component= {NavLink}
                        to= '/projects'
                        variant="contained"
                        endIcon={<BsArrowRight />}
                        sx={{
                            bgcolor: "#455368",
                            color: "#FFFFFE",
                            px: 3,
                            py: 1.5,
                            borderRadius: "13px",
                            fontFamily: "var(--font-body)",
                            fontSize: "14px",
                            fontWeight: 600,
                            textTransform: "none",
                            whiteSpace: "nowrap",
                            boxShadow: "none",

                            "&:hover": {
                                bgcolor: "#56677E",
                                boxShadow: "none"
                            }
                        }}
                    >
                        View Projects
                    </Button>

                </Stack>

            </Box>
        </Box>
    )
}

export default Connect
