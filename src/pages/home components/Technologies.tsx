import { Box } from "@mui/material"

function Technologies() {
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
                    xs: 4,
                    md: 8
                },
                pb: {
                    xs: 5,
                    md: 8
                }
            }}
        >

            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1400px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: {
                        xs: 5,
                        md: 4,
                        lg: 6
                    },
                    bgcolor: '#F6F3F7'
                }}
            >



            </Box>
        </Box>
    )
}

export default Technologies