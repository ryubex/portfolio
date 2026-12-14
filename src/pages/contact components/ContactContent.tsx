import { Box } from '@mui/material'

import ContactSidebar from './contactCardComponents/ContactSidebar'

function ContactContent() {
    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: {
                    xs: '1fr',
                    md: '0.9fr 1.3fr'
                },
                gap: 3,
                alignItems: 'start'
            }}
        >
            {/* Left Side Cards */}
            <ContactSidebar />

            {/* Right Side Card */}
        </Box>
    )
}

export default ContactContent