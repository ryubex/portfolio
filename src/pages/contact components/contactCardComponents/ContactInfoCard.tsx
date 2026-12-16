import { FaArrowUpRightFromSquare } from "react-icons/fa6"

import type { ReactNode } from 'react'
import {  Box, Typography, Card, CardContent, Button, Chip } from "@mui/material"

interface ContactInfoCardProps {
    icon: ReactNode
    label: string
    title: string
    description: string
    badge?: string
    actionLabel: string
    actionHref: string
    actionVariant?: 'text' | 'solid'
    secondaryActionLabel?: {
        label: string
        onClick: () => void
    }
}

function ContactInfoCard({ 
    icon, 
    label, 
    title, 
    description, 
    badge, 
    actionLabel, 
    actionHref, 
    actionVariant = 'text',
    secondaryActionLabel 
}: ContactInfoCardProps) {

    const isSolid = actionVariant === 'solid'

    return (
        <Card
            elevation={0}
            sx={{
                width: '100%',
                bgcolor: '#F5F2F6',
                borderRadius: '14px',
                transition: 'all 0.25s ease',
                border: '1px solid rgba(0, 0, 0, 0.025',
                '&:hover': {
                    boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.04)',
                }
            }}
        >
            <CardContent
                sx={{
                    p: 3,
                    '&:last-child': {
                        pb: 3
                    }
                }}
            >
                {/* Card Header */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 1.25
                    }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1
                        }}
                    >
                        <Box
                            sx={{
                                width: 32,
                                height: 32,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                bgcolor: '#EAE6EF',
                                color: '#005AC2',
                                borderRadius: '9px',
                                fontSize: 16
                            }}
                        >
                            {icon}
                        </Box>

                        <Typography
                            sx={{
                                fontSize: 12,
                                fontfamily: 'var(--font-sub)',
                                color: '#45404A'
                            }}
                        >
                            {label}
                        </Typography>
                    </Box>

                    {badge && (
                        <Chip
                            label={badge}
                            size="small"
                            sx={{
                                height: 21,
                                fontsize: 10,
                                fontfamily: 'var(--font-sub)',
                                bgcolor: '#EAE6EF',
                                borderradius: 1,
                                color: '#45404A'
                            }}
                        />
                    )}
                </Box>

                {/* Card Information */}
                <Box sx={{ mb: 1.75 }}>
                    <Typography
                        sx={{
                            fontsize: 16,
                            fontweight: 500,
                            color: '#1B1B1E',
                            fontfamily: 'var(--font-body)',
                            overflowWrap: 'anywhere',
                            mb: 0.25
                        }}
                    >
                        {title}
                    </Typography>

                    <Typography
                        sx={{
                            fontsize: 13,
                            color: '#45404A',
                            fontfamily: 'var(--font-body)',
                            lineHeight: 1.5
                        }}
                    >
                        {description}
                    </Typography>
                </Box>

                {/* Card Actions */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        flexwrap: 'wrap',
                        gap: 1
                    }}
                >
                    {secondaryActionLabel && (
                        <Button
                            size= 'small'
                            onclick= {secondaryActionLabel.onClick}
                            sx={{
                                bgcolor: '#EAE6EF',
                                color: '#1B1B1E',
                                borderradius: 2,
                                px: 1.75,
                                py: 0.65,
                                fontsize: 11,
                                textTransform: 'none',
                                boxshadow: 'none',
                                '&:hover': {
                                    bgcolor: '#DED9E6',
                                    boxshadow: 'none'
                                }
                            }}
                        >
                            {secondaryActionLabel.label}
                        </Button>
                    )}

                    <Button
                        component= 'a'
                        href= {actionHref}
                        target= {
                            actionHref.startsWith('http') 
                            ? '_blank' 
                            : undefined
                        }
                        rel= {
                            actionHref.startsWith('http')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        fullWidth= {isSolid}
                        size= 'small'
                        endIcon= {<FaArrowUpRightFromSquare size={11} />}
                        sx={{
                            flex: isSolid ? '1 1 100%' : '0 0 auto',
                            justifyContent: isSolid ? 'space-between' : 'flex-start',
                            bgcolor: isSolid ? '#303033' : 'transparent',
                            color: isSolid ? '#FFFFFF' : '#005AC2',
                            borderRadius: isSolid ? '12px' : 2,
                            px: isSolid ? 2 : 1,
                            py: isSolid ? 1 : 0.65,
                            fontSize: 11,
                            fontWeight: isSolid ? 600 : 500,
                            textTransform: 'none',
                            '&:hover': {
                                bgcolor: isSolid ? '#444448' : 'transparent',
                                boxShadow: 'none',
                                textDecoration: isSolid ? 'none' : 'underline'
                            }
                        }}
                    >   
                        {actionLabel}
                    </Button>
                </Box>
            </CardContent>
        </Card>
    )
}

export default ContactInfoCard
