
import { Box } from "@mui/material"

import Bio from "./profileSubSec/Bio"
import ProfileCard from "./profileSubSec/ProfileCard"
import TerminalCard from "./profileSubSec/TerminalCard"

function Profile() {
    return (
        <Box
            sx={{
                width: '100%',
                boxShadow: 'none',
                py: {
                    xs: 3,
                    sm: 4,
                    md: 5
                }
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    boxSizing: 'border-box',

                    px: {
                        xs: 2,
                        sm: 3
                    },

                    display: 'grid',

                    gridTemplateColumns: {
                        xs: '1fr',
                        md: '1.7fr 0.9fr'
                    },

                    alignItems: 'center',

                    columnGap: {
                        xs: 3,
                        md: 4
                    },
                    rowGap: 3
                }}
            >

                {/* Left Content */}
                <Box sx={{ minWidth: 0, alignSelf: 'start' }}>
                    <Bio />
                </Box>

                {/* Right Content */}
                <Box
                    sx={{
                        minWidth: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        width: '100%'
                    }}
                >
                    <ProfileCard />
                    <TerminalCard />
                </Box>

            </Box>
        </Box>
    )
}

export default Profile
