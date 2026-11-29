import { Box, Stack, Typography } from "@mui/material"

import { principles } from "../../data/principle"

function Principle() {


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
                    flexDirection: 'column',
                    gap: 3,
                    px: {
                        xs: 2,
                        sm: 3
                    },
                }}
            >

                {/* Header */}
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
                        Guiding Principles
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
                        Technical Interests & Philosophy
                    </Typography>
                </Box>

                <Stack
                    direction= "row"
                    spacing= {1.2}
                    useFlexGap
                >
                    {principles.map((principle) => {
                        const Icon = principle.icon

                        return(
                            <Box
                                key= {principle.id}
                                sx={{
                                    flex: {
                                        xs: '1 1 100%',
                                        sm: '1 1 calc(50% - 12px)'
                                    },
                                    p: 4,
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #E5E7EB',
                                    borderRadius: 3,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 1
                                }}
                            >

                                {/* Icon */}
                                <Box
                                    sx={{
                                        width: 48,
                                        height: 48,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: 2,
                                        backgroundColor: '#F1EDF0',
                                        color: principle.iconColor
                                    }}
                                >
                                    <Icon size= {24} />
                                </Box>

                                {/* Title */}
                                <Typography
                                    sx={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '20px',
                                        fontWeight: 600,
                                        color: '#1B1B1E'
                                    }}
                                >
                                    {principle.title}
                                </Typography>

                                {/* Description */}
                                <Typography
                                    sx={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: {
                                            xs: "13px",
                                            sm: "16px",
                                            md: "19px"
                                        },
                                        lineHeight: 1.5,
                                        color: '#47464A'
                                    }}
                                >
                                    {principle.description}
                                </Typography>

                            </Box>
                        )
                    })}
                </Stack>
            </Box> 
        </Box>   
    )
}

export default Principle