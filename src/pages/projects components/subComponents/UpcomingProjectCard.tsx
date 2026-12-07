
import { Box, Typography, Stack, Button, LinearProgress } from "@mui/material";

import ConstructionOutlinedIcon from "@mui/icons-material/ConstructionOutlined";
import TerminalIcon from "@mui/icons-material/Terminal";

function UpcomingProjectCard() {
    const progress = 65;

    return (
        <Box
            sx={{
                bgcolor: '#F6F2F7',
                borderRadius: 3,
                p: { xs: 2, md: 3 },
                border: '1px solid #F0EDF2',
                display: 'flex',
                flexDirection: 'column',
                gap: 2
            }}
        >
            {/* Development Status */}
            <Box
                sx={{
                    height: 153,
                    bgcolor: '#F0EDF2',
                    borderRadius: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 1
                }}
            >
                <Box
                    sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        bgcolor: '#E5E1E9',
                        display: 'grid',
                        placeItems: 'center',
                    }}
                >
                    <ConstructionOutlinedIcon
                        sx={{
                            color: '#0066CC',
                            fontSize: 21,
                        }}
                    />
                </Box>

                <Typography
                    sx={{
                        fontFamily: 'serif',
                        fontSize: 13,
                        color: '#34445C',
                    }}
                >
                    STATUS: IN_DEVELOPMENT
                </Typography>
            </Box>

            {/* Project Information */}
            <Box>
                <Typography
                    variant='h5'
                    sx={{
                        fontWeight: 500,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1
                    }}
                >
                    <Box
                        component= 'span'
                        sx={{
                            color: '#64A6AE',
                            fontSize: 20
                        }}
                    >
                        ●
                    </Box>

                    Next Project Brewing...
                </Typography>

                <Typography
                    sx={{
                        mt: 0.5,
                        color: '#34445C',
                        lineHeight: 1.55,
                        fontSize: { xs: 15, md: 18 }
                    }}
                >
                    Actively exploring full-stack Node.js & database-backed
                    web applications with Prisma, PostgreSQL, and scalable
                    microservices. Stay tuned or inspect commits directly
                    on GitHub.
                </Typography>
            </Box>

            {/* Roadmap Progress */}
            <Box
                sx={{
                    bgcolor: '#EBE7ED',
                    borderRadius: 2,
                    px: 2,
                    py: 1.75
                }}
            >
                <Stack
                    direction= 'row'
                    sx={{ 
                        mb: 1,
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: 'serif',
                            fontSize: 12,
                            color: '#34445C'
                        }}
                    >
                        Roadmap Milestone
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: 'serif',
                            fontSize: 12,
                            color: '#34445C'
                        }}
                    >
                        { progress }% complete
                    </Typography>
                </Stack>

                <LinearProgress
                    variant= 'determinate'
                    value= { progress }
                    sx={{
                        height: 6,
                        borderRadius: 5,
                        bgcolor: '#E2DEE5',
                        '& .MuiLinearProgress-bar': {
                            bgcolor: '#0863C5',
                            borderRadius: 5
                        }
                    }}
                />
            </Box>

            {/* GitHub Button and Version */}
            <Stack
                direction="row"
                sx={{ 
                    mt: 1,
                    justifyContent:'space-between',
                    alignItems:'center',
                    flexWrap:'wrap',
                    gap: 1
                }}
            >
                <Button
                    variant= 'contained'
                    startIcon= { <TerminalIcon /> }
                    href= 'https://github.com/ryubex'
                    target= '_blank'
                    rel= 'noopener noreferrer'
                    sx={{
                        bgcolor: '#E5E1E9',
                        color: '#243247',
                        borderRadius: 2,
                        px: 2,
                        py: 1,
                        fontSize: 13,
                        textTransform: 'none',
                        boxShadow: 'none',
                        '&:hover': {
                            bgcolor: '#DCD7E1',
                            boxShadow: 'none'
                        }
                    }}
                >
                    Follow on GitHub (@ryubex)
                </Button>

                <Typography
                    sx={{
                        fontFamily: 'serif',
                        fontSize: 12,
                        color: '#718096'
                    }}
                >
                    vNext WIP
                </Typography>
            </Stack>
        </Box>
    );
}

export default UpcomingProjectCard;
