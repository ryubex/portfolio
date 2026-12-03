import { Box, Typography, Chip } from "@mui/material"


function ProjectHeader() {
    return (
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
                    flexDirection: 'row',
                    alignItems: 'stretch',
                    justifyContent: 'space-between',
                    gap: 2,
                    borderRadius: '16px',
                    py: 4,
                }}
            >

                {/* Left Header */}
                <Box>
                    <Typography>
                        SRC/PAGES/PROJECTS.TSX
                    </Typography>
                </Box>

                {/* Right Header */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'row'
                    }}
                >
                    <Typography>
                        ARCH: MODULAR_GRID
                    </Typography>

                    <Typography>
                        INDEX: [0..N]
                    </Typography>

                    <Chip
                            label="DEPLOYED"
                            size="small"
                            sx={{
                                bgcolor: "#F1EDF1",
                                borderRadius: "999px",
                                width: "fit-content",
                                fontSize: 16,
                                fontFamily: 'var(--font-sub)',
                                color: "#45404A",
                                whiteSpace: "nowrap",
                                letterSpacing: "0.05em"
                            }}
                        />
                </Box>
            </Box>
        </Box>
    )
}

export default ProjectHeader