import { skill } from "../../data/skills"

import { Box, Typography, Stack } from "@mui/material"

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
                <Box sx={{ width: '100%', display: "flex", flexDirection: "row", justifyContent: 'space-between' }}>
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
                
                <Stack
                    direction= "row"
                    spacing= {2.5}
                    useFlexGap
                    sx={{
                        flexWrap: 'nowrap',
                        justifyContent: 'flex-start',
                        width: '100%'
                    }}
                >
                    {skill.map((skills) => {
                        const Icon = skills.icon

                        return(
                            <Box
                                key= {skills.id}
                                sx={{
                                    flex: {
                                        xs: '1 1 100%',
                                        sm: '1 1 calc(50% - 12px)'
                                    },
                                    p: 3.5,
                                    pt: 4,
                                    pb: 4,
                                    backgroundColor: '#FFFFFF',
                                    border: '1px solid #E5E7EB',
                                    borderRadius: 3,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    gap: 2.5
                                }}
                            >

                                {/* Top Half of Card */}
                                <Box
                                    sx={{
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
                                            backgroundColor: skills.iconBg,
                                            color: skills.iconColor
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
                                        {skills.title}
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
                                        {skills.description}
                                    </Typography>

                                    {/* Tags */}
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            gap: 1
                                        }}
                                    >
                                        {skills.tags.map((tag) => (
                                            <Box
                                                key= {tag}
                                                sx={{
                                                    px: 1.5,
                                                    py: 0.5,
                                                    borderRadius: '20px',
                                                    backgroundColor: '#F0EDF2',
                                                    fontFamily: 'var(--font-sub)',
                                                    fontSize: '16px',
                                                    color: '#343139'
                                                }}
                                            >
                                                {tag}
                                            </Box>    
                                        ))}
                                    </Box>
                                </Box>
     

                                {/* Summary */}    
                                <Box
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: 'center',
                                        gap: 2,
                                        bgcolor: "#F5F1F6",
                                        borderRadius: "12px",
                                        p: 2,
                                        
                                    }}
                                >

                                    <Typography
                                        sx={{
                                            fontFamily: "var(--font-body)",
                                            fontSize: {
                                                xs: "14px",
                                                md: "16px"
                                            },
                                            lineHeight: 1.65,
                                            color: "#45404A"
                                        }}
                                    >
                                        {skills.summary}
                                    </Typography>
                                </Box>
                            </Box>
                        )
                    })}
                </Stack>            

            </Box>
        </Box>
    )
}

export default Skills