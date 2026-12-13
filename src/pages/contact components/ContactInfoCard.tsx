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
    secondaryActionLabel?: {
        label: string
        onClick: () => void
    }
}

function ContactInfoCard({ icon, label, title, description, badge, actionLabel, actionHref, secondaryActionLabel }: ContactInfoCardProps) {
    return (
        <Card
            elevation={0}
            sx={{
                width: '100%',
                bgcolor: '#F5F2F6',
                borderRadius: 3,
                transition: 'all 0.25s ease',
                '&:hover': {
                    boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.04)',
                }
            }}
        >
            <CardContent
                sx={{
                    p: 2.5,
                    '&:last-child': {
                        pb: 2.5
                    }
                }}
            >
                {/* Card Header */}
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 1.5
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
                                width: 30,
                                height: 30,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                bgcolor: '#EAE6EF',
                                color: '#005AC2',
                                borderRadius: 2
                            }}
                        >
                            {icon}
                        </Box>

                        <Typography
                            sx={{
                                fontSize: 13,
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
                            }}
                        />
                    )}
                </Box>

                {/* Card Information */}
                <Box sx={{ mb: 1.5 }}>
                    <Typography
                        sx={{
                            fontsize: 16,
                            fontweight: 500,
                            color: '#1B1B1E',
                            fontfamily: 'var(--font-body)',
                            overflowWrap: 'anywhere'
                        }}
                    >
                        {title}
                    </Typography>

                    <Typography
                        sx={{
                            fontsize: 13,
                            color: '#45404A',
                            fontfamily: 'var(--font-body)'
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
                                px: 1.5,
                                py: 0.5,
                                fontsize: 11,
                                texttransform: 'none',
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
                        size= 'small'
                        endIcon= {<FaArrowUpRightFromSquare size={12} />}
                        sx={{
                            bgcolor: '#005AC2',
                            fontSize: 11,
                            textTransform: 'none',
                            '&:hover': {
                                bgcolor: 'transparent',
                                textDecoration: 'underline'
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
