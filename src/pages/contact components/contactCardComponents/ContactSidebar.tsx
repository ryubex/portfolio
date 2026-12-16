import { Box } from '@mui/material'

import ContactInfoCard from './ContactInfoCard'
import ContactInfoPanel from './ContactInfoPanel'

import { FaAt, FaCode, FaEnvelope, FaGithub } from "react-icons/fa6"

function ContactSidebar() {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: '22px',
                width: '100%'
            }}
        >
            {/* Direct Email */}
            <ContactInfoCard
                icon= { <FaAt /> }
                decorationIcon= { <FaEnvelope /> }
                label= 'DIRECT EMAIL'
                title= 'christopherlet213@gmail.com'
                description= 'Click to open default email client'
                badge= 'PRIMARY'
                actionLabel= 'Send Email'
                actionHref= 'mailto:christopherlet213@gmail.com'
                actionVariant= 'text'
                secondaryActionLabel= {{
                    label: '▢  Copy Email',
                    onClick: () => {
                        navigator.clipboard.writeText(
                            'christopherlet213@gmail.com'
                        )
                    }
                }}
            /> 

            {/* GitHub */}
            <ContactInfoCard
                icon= { <FaGithub /> }
                decorationIcon= { <FaCode /> }
                label= 'GITHUB'
                title= 'github.com/rubex'
                description= 'Repositories, experimental widgets, & contributions'
                badge= 'Open Source'
                actionLabel= 'Visit Ryubex on GitHub'
                actionHref= 'https://github.com/ryubex'
                actionVariant= 'solid'
            />

            {/* Telemetry / Logistics */}
            <ContactInfoPanel />
        </Box>
    )
}

export default ContactSidebar