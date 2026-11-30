import Profile from "./about components/Profile"
import Experience from "./about components/Experience"
import Skills from "./about components/Skills"
import Principles from "./about components/Principles"
import Connect from "./about components/Connect"

import { Box } from "@mui/material"


function AboutPage() {
    return (
        <Box
            component='main'
            sx={{
                minHeight: {
                    xs: "calc(100svh - 80px)",
                    md: "calc(100vh - 80px)"
                },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                bgcolor: '#FBF9FD',
            }}
        >

            {/* First Section/Hero Section */}
            <Profile />

            {/* Second Section/Technology Section */}
            <Experience />

            {/* Third Section/Featured Projects */}
            <Skills />

            {/* Fourth Section/Engineering Philosophy */}
            <Principles />

            {/* Fifth Section/Summary */}
            <Connect />
        </Box>
    )
}

export default AboutPage