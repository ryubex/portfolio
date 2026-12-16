import { Box } from '@mui/material'

import ContactSidebar from './contactCardComponents/ContactSidebar'
import ContactForm from './contactCardComponents/ContactForm'

function ContactContent() {
    return (
        <Box
            sx={{
                width: "100%",
                boxShadow: "none",
                pb: {
                    xs: 3,
                    sm: 4,
                    md: 5
                }
            }}
        >
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        md: '0.9fr 1.3fr'
                    },
                    gap: 3,
                    alignItems: 'start',
                    px: {
                        xs: 2,
                        sm: 3
                    }
                }}
            >
                {/* Left Side Cards */}
                <ContactSidebar />

                {/* Right Side Card */}
                <ContactForm />
            </Box>
        </Box>
    )
}

export default ContactContent