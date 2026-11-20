import { Box, Stack, Typography } from "@mui/material"

import { disciplines } from "../../data/discipline"

function Philosophy() {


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
                    xs: 2,
                    md: 6
                },
                pb: {
                    xs: 3,
                    md: 6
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
                    gap: 2,
                    borderRadius: '16px',
                    py: 4,
                }}
            >

                {/* Header */}
                <Box>
                    <Typography
                        sx={{
                            color: '#005AC2',
                            fontFamily: 'var(--font-sub)',
                            fontSize: '14px',
                            fontWeight: 600,
                            letterSpacing: '0.6px',
                            lineHeight: 1.2
                        }}
                    >
                        ENGINEERING PHILOSOPHY
                    </Typography>    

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
                            letterSpacing: "-1.5px",
                            color: "#1B1B1E",
                            mb: 1
                        }}
                    >
                        CORE DISCIPLINES & FOCUS AREAS
                    </Typography>
                </Box>

                <Stack
                    direction= "row"
                    spacing= {1.2}
                    useFlexGap
                >
                    {disciplines.map((discipline) => {
                        const Icon = discipline.icon

                        return(
                            <Box
                                key= {discipline.id}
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
                                        backgroundColor: discipline.iconBg,
                                        color: discipline.iconColor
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
                                    {discipline.title}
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
                                    {discipline.description}
                                </Typography>

                            </Box>
                        )
                    })}
                </Stack>
  
            </Box> 
        </Box>   
    )
}

export default Philosophy