
import { Box, Typography } from "@mui/material";
import ConstructionOutlinedIcon from "@mui/icons-material/ConstructionOutlined";

function UpcomingProjectCard() {
    return (
        <Box
            sx={{
                bgcolor: '#F3F0F5',
                borderRadius: 3,
                p: 2.5,
            }}
        >
            <Box
                sx={{
                    height: 150,
                    bgcolor: '#EFECF1',
                    borderRadius: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 1.5,
                }}
            >
                <ConstructionOutlinedIcon
                    sx={{
                        color: '#0066FF',
                        bgcolor: '#E5E1E9',
                        borderRadius: '50%',
                        p: 1,
                        fontSize: 36,
                    }}
                />

                <Typography
                    sx={{
                        fontSize: 10,
                        letterSpacing: 1,
                        color: '#536078',
                    }}
                >
                    STATUS: IN_DEVELOPMENT
                </Typography>
            </Box>

            <Typography
                variant='h6'
                sx={{ mt: 1.5 }}
            >
                <Box
                    component='span'
                    sx={{ color: '#008B91' }}
                >
                    ●
                </Box>{' '}
                Next Project Brewing
            </Typography>
        </Box>
    );
}

export default UpcomingProjectCard;
