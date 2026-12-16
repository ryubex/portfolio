import { Box, Card, CardContent, Typography } from '@mui/material'

import { useState, useEffect } from 'react'
import { FaRegCompass, FaRegClock, FaRegFolder } from "react-icons/fa6"

import ContactDetailRow from './ContactDetailRow'

function ContactInfoPanel() {

    const [ currentTime, setCurrentTime ] = useState('')

    useEffect(() => {
        const updateTime = () => {
            const time = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Manila',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            }).format(new Date())

            setCurrentTime(`${time} PHT`)
        }
        updateTime()

        const interval = setInterval(updateTime, 1000)

        return () => clearInterval(interval) 
    }, [])

    return(
        <Card
            elevation={0}
            sx={{
                width: '100%',
                bgcolor: '#FFFFFF',
                border: '1px solid #EEEAF0',
                borderRadius: '14px',
                boxShadow: 'none'
            }}
        >
            <CardContent
                sx={{
                    p: 2.75,
                    '&:last-child': {
                        pb: 2.75
                    }
                }}
            >
                {/* Header */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 2
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 12,
                            fontfamily: 'var(--font-sub)',
                            color: '#45404A',
                            letterSpacing: '0.2px'
                        }}
                    >
                        TELEMETRY // LOGISTICS
                    </Typography>

                    <Box
                        sx={{
                            width: 10,
                            height: 10,
                            borderRadius: '50%',
                            bgcolor: '#007F8B'
                        }}
                    />
                </Box>

                {/* Information Rows */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        mb: 2
                    }}
                >
                    <ContactDetailRow
                        icon={<FaRegCompass />}
                        title="Based in Philippines"
                        description="GMT+8 (Asia/Manila) • Overlap friendly for US, APAC, & EMEA"
                    />

                    <ContactDetailRow
                        icon={<FaRegFolder />}
                        title="Role Availability"
                        description="Open to Remote & On-site Junior Developer / 
                        Front-End roles"
                    />
                </Box>

                {/* Current Time */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 1,
                        bgcolor: '#F1EDF1',
                        borderRadius: '9px',
                        px: 1.5,
                        py: 1
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            color: '#45404A'
                        }}
                    >
                        <FaRegClock size= {13}/>

                        <Typography 
                            sx={{ 
                                fontSize: 11,
                                fontFamily: 'var(--font-sub)',
                                color: '#45404A'
                            }}
                        >
                            Current Manila Time:
                        </Typography>
                    </Box>

                    <Typography 
                        sx={{ 
                            fontSize: 11,
                            fontWeight: 600,
                            fontFamily: 'var(--font-sub)',
                            color: '#1B1B1E',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {currentTime}
                    </Typography>
                </Box>

                {/* Footer */}
                <Box
                    sx={{
                        mt: 1.75,
                        p: 1.5,
                        bgcolor: '#F1EDF1',
                        borderRadius: '10px'
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 12,
                            fontstyle: 'italic',
                            lineHeight: 1.7,
                            color: '#45404A',
                            fontFamily: 'var (--font-body)'
                        }}
                    >
                        "I typically respond within 24 hours.
                        Looking forward to connecting!"
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    )
}

export default ContactInfoPanel