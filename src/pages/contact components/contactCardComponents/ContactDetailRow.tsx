import type { ReactNode } from 'react'
import { Box, Typography } from "@mui/material"

interface ContactDetailRowProps {
    icon: ReactNode
    title: string
    description: string
}

function ContactDetailRow({ icon, title, description }: ContactDetailRowProps) {
    return(
        <Box
            sx={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 1.75
            }}
        >
            <Box
                sx={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: '#F1EDF1',
                    color: '#005AC2',
                    borderRadius: 2,
                    fontSize: 16
                }}
            >
                {icon}
            </Box>

            <Box sx={{ flex: 1 }}>
                <Typography
                    sx={{
                        fontSize: 19,
                        fontWeight: 600,
                        color: '#1B1B1E',
                        fontFamily: 'var(--font-body)',
                        overflowWrap: 'anywhere',
                        mb: 0.75
                    }}
                >
                    {title}
                </Typography>

                <Typography
                    sx={{
                        fontSize: 13,
                        color: '#45404A',
                        lineHeight: 1.5,
                        fontFamily: 'var(--font-body)',
                    }}
                >
                    {description}
                </Typography>
            </Box>
        </Box>
        
        
    )
}

export default ContactDetailRow