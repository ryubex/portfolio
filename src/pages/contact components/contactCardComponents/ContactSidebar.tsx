import { Box } from '@mui/material'

import ContactInfoCard from './contactCardComponents/ContactInfoCard'
import ContactInfoPanel from './contactCardComponents/ContactInfoPanel'

import { FaAt, FaGithub } from "react-icons/fa6"
import { GoMail } from 'react-icons/go'
function Sidebar() {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                width: '100%'
            }}
        >
            {/* Direct Email */}
            <ContactInfoCard
                icon= { <FaAt /> }
                label= 'DIRECT EMAIL'
                title= 'christopherlet213@gmail.com'
                description= 'Click to open default email client'
                actionLabel= 'Send Email'
                actionHref= 'mailto:christopherlet213@gmail.com'
                secondaryActionLabel= {{
                    label: 'Copy Email',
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
                label= 'GITHUB'
                title= 'github.com/rubex'
                description= 'Repositories, experimental widgets, & contributions'
                badge= 'Open Source'
                actionLabel= 'Visit Ryubex on GitHub'
                actionHref= 'https://github.com/ryubex'
            />

            {/* Telemetry / Logistics */}
            <ContactInfoPanel />
        </Box>
    )
}

export default Sidebar