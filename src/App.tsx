import { Box } from "@mui/material"

import SectionDivider from "./components/SectionDivider"
import NavBar from "./components/Navbar"
import HeroSection from "./sections/HeroSection"
import ProjectSection from "./sections/ProjectComponents/ProjectSection"

function App() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#F4F6FB'
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '1100px',
          mx: 'auto'
        }}
      >
        <NavBar />

        <HeroSection />

        <SectionDivider />

        <ProjectSection />
      </Box>
    </Box>  
  )
}

export default App
