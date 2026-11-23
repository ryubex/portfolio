import { Box, Typography } from "@mui/material"

function TerminalCard() {

    return (

        <Box
            sx={{
                width: '100%',
                p: 3,
                borderRadius: 3,
                bgcolor: '#2D2D30',
                color: '#fff',
                boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
            }}
        >

            {/* Terminal Header */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mb: 2
                }}
            >

                <Box
                    sx={{
                        display: 'flex',
                        gap: 1
                    }}
                >
                    {[ "#ef4444", "#22d3ee", "#0891b2" ].map((color) => (
                        <Box
                            key= { color }
                            sx= {{
                                width: 11,
                                height: 11,
                                borderRadius: '50%',
                                bgcolor: color
                            }}
                        />
                    ))}
                </Box>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: '#ddd',
                        fontFamily: 'var(--font-mono)'
                    }}
                >
                    cj@devbox:~/profile
                </Typography>
            </Box>

            {/* Terminal Body */}
            <Box
                sx={{
                    fontSize: 14,
                    lineHeight: 1.9
                }}
            >

                <Box
                    sx={{
                        mb:1
                    }}
                >

                    <Typography
                        sx={{
                            fontSize: 14,
                            fontFamily: 'var(--font-mono)',
                            color: '#fff'
                        }}
                    >
                        <Box component= 'span' sx= {{ color: '#22d3ee' }}>$</Box> whomami
                    </Typography>

                    <Typography 
                        sx= {{ 
                            fontSize: 14, fontFamily: 'var(--font-mono)' 
                        }}
                    >
                        christopher-john-let
                    </Typography>
                </Box>

                <Box>
                    
                    <Typography
                        sx={{
                            fontSize: 14,
                            fontFamily: 'var(--font-mono)',
                            color: '#fff'
                        }}
                    >
                        <Box component= 'span' sx= {{ color: '#22d3ee' }}>$</Box>{" "}
                        cat specialization.json
                    </Typography>

                    <Box
                        component= 'pre'
                        sx={{
                            mt: 0.5,
                            mb: 0,
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'anywhere',
                            fontSize: 13,
                            lineHeight: 1.9,
                            fontFamily: 'var(--font-mono)'
                        }}
                    >

                        {"{\n"}
                        {" "}
                        <Box component= 'span' sx={{ color: '#f0abfc'}}>
                            "primary"
                        </Box>
                        : "Front-End Engineering",{"\n"}
                        {" "}
                        <Box component= 'span' sx={{ color: '#f0abfc'}}>
                            "degree"
                        </Box>
                        : "B.S. Computer Engineering",{"\n"}
                        {" "}
                        <Box component= 'span' sx={{ color: '#f0abfc'}}>
                            "status"
                        </Box>
                        : "Ready for impact",{"\n"}
                        {" "}
                        <Box component= 'span' sx={{ color: '#f0abfc'}}>
                            "core_values"
                        </Box>
                        : ["Determinism", "Clean UI", "Accessible Web"]{"\n"}
                        {"}"}
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}

export default TerminalCard