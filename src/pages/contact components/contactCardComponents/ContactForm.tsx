import { useState } from "react";

import { Box, Typography, Card, CardContent, TextField, Button, Chip } from '@mui/material'

import { FaCircleInfo, FaPaperPlane, FaLock } from 'react-icons/fa6'

function ContactForm() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    
    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = event.target

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleTopic = (topic: string) => {
        setFormData((prev) => ({
            ...prev,
            subject: topic
        }))
    }

    const handleSubmit = (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        console.log('Contact Form Data', formData)

        alert('Form submitted! This is currently prototype.')
    }

    const inputStyles = {
        '& .MuiOutlinedInput-root' : {
            borderRadius: '12px',
            bgcolor: '#F5F2F6',
            fontSize: 15,
            height: 48,

            '& fieldset' : {
                borderColor: 'transparent'
            },

            '&:hover fieldset' : {
                borderColor: '#D9D3DF',
            },

            '&.Mui-focused fieldset' : {
                borderColor: '#005AC2',
                borderWidth: '1px'
            }
        },

        '& .MuiOutlinedInput-input' : {
            px: 2,
            py: 1.5,

            '&::placeholder' : {
                color: '#92909A',
                opacity: 1
            }
        }
    }

    return(
        <Card
            elevation= { 0 }
            sx={{
                width: '100%',
                bgcolor: '#FFFFFF',
                border: '1px solid #EEEAF0',
                borderRadius: 3
            }}
        >
            <CardContent
                sx={{
                    p: 3.5,
                    '&:last-child': {
                        pb: 3.5
                    }
                }}
            >
                <Box
                    component= 'form'
                    onSubmit= { handleSubmit }
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2.5
                    }}
                >

                    {/* Prototype Notice */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 1.75,
                            bgcolor: '#F1EDF1',
                            borderRadius: '12px',
                            p: 2.5
                        }}
                    >
                        <FaCircleInfo 
                            color= '#005AC2'
                            size= { 18 }
                        />

                        <Box>
                            <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                                Client-Side Prototype Form
                            </Typography>

                            <Typography sx={{ fontSize: 13, color: '#45404A', lineHeight: 1.6 }}>
                                Note: This form simulates instant client-side feedback.
                                For urgent matters, email me directly at 

                                <Box
                                    component= 'a'
                                    href= 'mailto:christopherlet213@gmail.com'
                                    sx={{
                                        color: '#005AC2',
                                        ml: 0.5,
                                        textDecoration: 'none'
                                    }}
                                >
                                    christopherlet213@gmail.com
                                </Box>
                            </Typography>
                        </Box>
                    </Box>

                    {/* Name & Email */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: '1fr 1fr'
                            },
                            gap: 2
                        }}
                    >
                        <Box>
                            <Typography sx={{ fontSize: 13, fontWeight: 400, mb: 0.75, color: '#1B1B1E' }}>
                                Your Name <Box component= 'span' sx={{ color: 'red' }}>*</Box>
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                name= 'name'
                                placeholder= 'e.g. Christopher John Let'
                                value= { formData.name }
                                onChange= { handleChange }
                                size= 'small'
                                sx= {inputStyles}
                            />
                        </Box>

                        <Box>
                            <Typography sx={{ fontSize: 13, fontWeight: 400, mb: 0.75, color: '#1B1B1E' }}>
                                Email Address <Box component= 'span' sx={{ color: 'red' }}>*</Box>
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                type= 'email'
                                name= 'email'
                                placeholder= 'e.g. christopherlet@example.com'
                                value= { formData.email }
                                onChange={ handleChange }
                                size= 'small'
                                sx= {inputStyles}
                            />
                        </Box>
                    </Box>

                    {/* Subject */}
                    <Box>
                        <Typography sx={{ fontSize: 13, fontWeight: 400, mb: 0.75, color: '#1B1B1E' }}>
                            Subject
                        </Typography>

                        <TextField
                            fullWidth
                            name= 'subject'
                            placeholder= 'e.g. Junior Front-End Role / Collaboration'
                            value= { formData.subject }
                            onChange={ handleChange }
                            size= 'small'
                            sx= {inputStyles}
                        />
                    </Box>

                    {/* Message */}
                    <Box>
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                mb: 0.75
                            }}
                        >
                            <Typography sx={{ fontSize: 13, fontWeight: 400, mb: 0.75, color: '#1B1B1E' }}>
                                Message <Box component= 'span' sx={{ color: 'red' }}>*</Box>
                            </Typography>

                            <Typography sx={{ fontSize: 11, color: '#777' }}>
                                {formData.message.length} / 1000
                            </Typography>
                        </Box>

                        <TextField
                            fullWidth
                            required
                            multiline
                            rows= { 5 }
                            name= 'message'
                            placeholder= 'Tell me about your projects, team, or opportunity...'
                            value= { formData.message }
                            onChange={ handleChange }
                            slotProps={{
                                htmlInput: {
                                    maxLength: 1000
                                }
                            }}
                            sx={{
                                ...inputStyles,

                                '& .MuiOutlinedInput-root' : {
                                    ...inputStyles['& .MuiOutlinedInput-root'],
                                    height: 'auto',
                                    minHeight: 150,
                                    alignItems: 'flex-start',
                                    boxSizing: 'border-box'
                                },

                                '& .MuiOutlinedInput-input' : {
                                    px: 2,
                                    py: 1.75,
                                    boxSizing: 'border-box'
                                }
                            }}
                        />
                    </Box>

                    {/* Quick Topics */}
                    <Box>
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: 0.75
                            }}
                        >
                            <Typography sx={{ fontSize: 12 }}>
                                Quick Topic:
                            </Typography>

                            {[
                                'Hiring / Junior Role',
                                'Project Collab',
                                'Say Hi'
                            ].map((topic) => (
                                <Chip
                                    key= { topic }
                                    label= { `+ ${topic}` }
                                    size= 'small'
                                    onClick= {() => handleTopic(topic)}
                                    sx={{
                                        height: 26,
                                        fontSize: 11,
                                        bgcolor: '#F1EDF1',
                                        cursor: 'pointer',
                                        borderRadius: '20px',

                                        '& .MuiChip-label' : {
                                            px: 1.5
                                        },

                                        '&:hover' : {
                                            bgcolor: '#E5DFE9'
                                        }
                                    }}
                                />
                            ))}
                        </Box>
                    </Box>

                    {/* Footer and Submit */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 2,
                            mt: 0.5
                        }}
                    >
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1
                            }}
                        >
                            <FaLock size={12} color="#777"/>

                            <Typography sx={{
                                fontSize: 12,
                                color: '#777'
                            }}>
                                No spam guarantee
                            </Typography>
                        </Box>

                        <Button
                            type="submit"
                            variant="contained"
                            endIcon={<FaPaperPlane/>}
                            sx={{
                                bgcolor: '#005AC2',
                                borderRadius: '12px',
                                px: 2.5,
                                py: 1.5,
                                minWidth: 157,
                                minHeight: 48,
                                fontSize: 13,
                                fontWeight: 600,
                                textTransform: 'none',
                                boxShadow: 'none',

                                '&:hover': {
                                    bgcolor: '#004A9F',
                                    boxShadow: 'none'
                                }
                            }}
                        >
                            Send Message
                        </Button>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    )
}

export default ContactForm