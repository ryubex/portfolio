import { Box, Typography, Button } from '@mui/material'

function HeroSection() {
    return (
        <Box>
            <Typography>
                Hi, I'm CJ.
                <span>
                    I build responsive web apps,
                    mostly with React.
                </span>
            </Typography>

            <Typography>
                I'm an aspiring web developer and Computer Engineering
                graduate. I like interfaces that are clean and practical to use.
            </Typography>

            <Box>
                <Button>
                    See my work
                </Button>

                <Button>
                    Email me
                </Button>
            </Box>
            
        </Box>
        
    )
}

export default HeroSection