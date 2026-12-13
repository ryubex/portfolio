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
                gap: 1.5
            }}
        >
            <Box
                sx={{
                    width: 30,
                    height: 30,
                    flexshrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: '#F1EDF1',
                    color: '#005AC2',
                    borderRadius: 2
                }}
            >
                {icon}
            </Box>

            <Box sx={{ flex: 1 }}>
                <Typography
                    sx={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: '#1B1B1E',
                        fontfamily: 'var(--font-body)'
                    }}
                >
                    {title}
                </Typography>

                <Typography
                    sx={{
                        fontSize: 12,
                        color: '#45404A',
                        lineheight: 1.5,
                        fontfamily: 'var(--font-body)',
                    }}
                >
                    {description}
                </Typography>
            </Box>
        </Box>
        
        
    )
}

export default ContactDetailRow