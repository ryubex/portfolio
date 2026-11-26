import { Box, Typography } from "@mui/material"

function Skills() {
    return (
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

            {/* Header */}
            <Box
                sx={{
                    width: "100%",
                    boxSizing: "border-box",
                    px: {
                        xs: 2,
                        sm: 3
                    },
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: 'space-between',
                    gap: 3
                }}
            >

                {/* Left Header */}
                <Box>
                    <Typography
                        sx={{
                            color: "#005AC2",
                            fontFamily: "var(--font-sub)",
                            fontSize: "16px",
                            fontWeight: 600,
                            letterSpacing: "0.6px",
                            lineHeight: 1.2
                        }}
                    >
                        Technical Repertoire
                    </Typography>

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
                            color: "#1B1B1E",
                            mb: 1
                        }}
                    >
                        Skills & Current Technologies
                    </Typography>
                </Box>

                {/* Right Header */}
                <Typography
                    sx={{
                            fontFamily: "var(--font-body)",
                            fontSize: {
                                xs: "14px",
                                md: "16px"
                            },
                            letterSpacing: 1,
                            lineHeight: 1.65,
                            color: "#45404A",
                            maxWidth: '30%'
                        }}
                >
                    A disciplined stack focused on front-end excellence, backed by
                    ongoing integration of full-stack services and modern build 
                    pipelines.
                </Typography>
            </Box>

                        

        </Box>
    )
}

export default Skills