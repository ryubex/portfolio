import Bio from "./profileSubSec/Bio"

import { Box } from "@mui/material"


function Profile() {

    return(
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

                    // Match MUI Container horizontal gutters
                    px: {
                        xs: 2,
                        sm: 3
                    },

                    display: 'flex',
                    flexDirection: {
                        xs: 'column',
                        md: 'row'
                    },
                    justifyContent: 'space-between',
                    alignItems: {
                        xs: 'flex-start',
                        md: 'center'
                    },
                    gap: {
                        xs: 3,
                        md: 2
                    }
                }}
            >

                {/* Left Content */}
                <Bio />

            </Box>

        </Box>
    )

}

export default Profile