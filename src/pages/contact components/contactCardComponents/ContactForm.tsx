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
                    p: 3,
                    '&:last-child': {
                        pb: 3
                    }
                }}
            >
                <Box
                    component= 'form'
                    onSubmit= { handleSubmit }
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2
                    }}
                >

                    {/* Prototype Notice */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 1.5,
                            bgcolor: '#F1EDF1',
                            borderRadius: 2,
                            p: 2
                        }}
                    >
                        <FaCircleInfo 
                            color= '#005AC2'
                            size= { 15 }
                        />

                        <Box>
                            <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
                                Client-Side Prototype Form
                            </Typography>

                            <Typography sx={{ fontSize: 11, color: '#45404A' }}>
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
                            <Typography sx={{ fontSize: 12, mb: 0.75 }}>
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
                            />
                        </Box>

                        <Box>
                            <Typography sx={{ fontSize: 12, mb: 0.75 }}>
                                Email Address <Box component= 'span' sx={{ color: 'red' }}>*</Box>
                            </Typography>

                            <TextField
                                fullWidth
                                required
                                type= 'email'
                                placeholder= 'e.g. christopherlet@example.com'
                                value= { formData.email }
                                onChange={ handleChange }
                                size= 'small'
                            />
                        </Box>
                    </Box>

                    {/* Subject */}
                    <Box>
                        <Typography sx={{ fontSize: 12, mb: 0.75 }}>
                            Subject
                        </Typography>

                        <TextField
                            fullWidth
                            name= 'subject'
                            placeholder= 'e.g. Junior Front-End Role / Collaboration'
                            value= { formData.subject }
                            onChange={ handleChange }
                            size= 'small'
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
                            <Typography sx={{ fontSize: 12 }}>
                                Message <Box component= 'span' sx={{ color: 'red' }}>*</Box>
                            </Typography>

                            <Typography sx={{ fontSize: 10, color: '#777' }}>
                                {formData.message.length} /1000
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
                            inputProps={{
                                maxLength: 1000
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
                            <Typography sx={{ fontSize: 11 }}>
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
                                        height: 22,
                                        fontSize: 10,
                                        bgcolor: '#F1EDF1',
                                        cursor: 'pointer'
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
                            flexWrap: 'wrap',
                            gap: 2,
                            mt: 0.5
                        }}
                    >
                        <FaLock size= { 11 } color= '#777'/>

                        <Typography sx={{ fontSize: 11, color: '#777' }}>
                            No Spam guarantee
                        </Typography>
                    </Box>

                    <Button
                        type= 'submit'
                        variant= 'contained'
                        endIcon= { <FaPaperPlane/> }
                        sx={{
                            bgcolor: '#005AC2',
                            borderRadius: 2,
                            px: 2.5,
                            py: 1,
                            fontSize: 11,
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
            </CardContent>
        </Card>
    )
}

export default ContactForm