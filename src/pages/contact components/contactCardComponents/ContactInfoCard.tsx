import { FaArrowUpRightFromSquare, FaEnvelope, FaCode } from "react-icons/fa6"

import type { ReactNode } from 'react'
import {  Box, Typography, Card, CardContent, Button, Chip } from "@mui/material"

interface ContactInfoCardProps {
    icon: ReactNode
    decorationIcon?: ReactNode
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
    decorationIcon,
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
                position: 'relative',
                overflow: 'hidden',
                bgcolor: '#F5F2F6',
                borderRadius: '14px',
                transition: 'all 0.25s ease',
                border: '1px solid rgba(0, 0, 0, 0.025',
                '&:hover': {
                    boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.04)',
                }
            }}
        >
            {decorationIcon && (
                <Box
                    sx={{
                        position: 'absolute',
                        top: 24,
                        right: 20,
                        color: '#DDE0ED',
                        fontSize: 55,
                        opacity: 0.9,
                        pointerEvents: 'none',
                        zIndex: 0
                    }}
                >
                    {decorationIcon}
                </Box>
            )}

            <CardContent
                sx={{
                    position: 'relative',
                    zIndex: 1,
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
                                width: 40,
                                height: 40,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                bgcolor: '#EAE6EF',
                                color: '#005AC2',
                                borderRadius: '10px',
                                fontSize: 18
                            }}
                        >
                            {icon}
                        </Box>

                        <Typography
                            sx={{
                                fontSize: 14,
                                fontFamily: 'var(--font-sub)',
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
                                height: 24,
                                fontSize: 13,
                                fontFamily: 'var(--font-sub)',
                                bgcolor: 'transparent',
                                color: '#45404A',
                                borderRadius: 0,
                                position: 'relative',
                                zIndex: 2,
                                '& .MuiChip-label' : {
                                    px: 0
                                }
                            }}
                        />
                    )}
                </Box>

                {/* Card Information */}
                <Box sx={{ mb: 1.75 }}>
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
                            fontSize: 15,
                            color: '#45404A',
                            fontFamily: 'var(--font-body)',
                            lineHeight: 1.6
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
                        flexWrap: 'wrap',
                        gap: 1
                    }}
                >
                    {secondaryActionLabel && (
                        <Button
                            size= 'small'
                            onClick= {secondaryActionLabel.onClick}
                            sx={{
                                bgcolor: '#EAE6EF',
                                color: '#1B1B1E',
                                borderRadius: 2,
                                px: 1.75,
                                py: 0.8,
                                fontSize: 12,
                                textTransform: 'none',
                                boxShadow: 'none',
                                '&:hover': {
                                    bgcolor: '#DED9E6',
                                    boxShadow: 'none'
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
                            px: isSolid ? 2.25 : 1.5,
                            py: isSolid ? 1.5 : 1,
                            fontSize: 13,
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
