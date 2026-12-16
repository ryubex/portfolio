import ContactHeader from "./contact components/ContactHeader"
import ContactContent from "./contact components/ContactContent"


import { Box } from "@mui/material"

function ContactPage() {
    return(
        <Box
            component='main'
            sx={{
                minHeight: {
                    xs: "calc(100svh - 80px)",
                    md: "calc(100vh - 80px)"
                },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                bgcolor: '#FBF9FD',
            }}
        >

            {/* First Section/Hero Section */}
            <ContactHeader />

            {/* Second Section/Technology Section */}
            <ContactContent />

            {/* Third Section/Featured Projects */}
            

            {/* Fourth Section/Engineering Philosophy */}
            

            {/* Fifth Section/Summary */}
            
        </Box>
    )
}

export default ContactPage