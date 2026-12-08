import ProjectHeader from "./projects components/ProjectHeader"
import ProjectYearChip from "./projects components/ProjectYearChip"
import ProjectPageTitle from "./projects components/ProjectPageTitle"
import ProjectLastSection from "./projects components/ProjectLastSection"
import SectionDivider from "../components/SectionDivider"
import FeaturedProjects from "./projects components/FeaturedProjects"

import { Box } from "@mui/material"

function ProjectsPage() {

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
                bgcolor: '#FBF9FD'
            }}
        >

            {/* First Section/Hero Section */}
            <ProjectHeader />
            <SectionDivider />

            {/* Second Section/Technology Section */}
            <ProjectYearChip />
            <ProjectPageTitle />

            {/* Third Section/Featured Projects */}
            <FeaturedProjects />

            {/* Fourth Section/Engineering Philosophy */}
            

            {/* Fifth Section/Summary */}
            <SectionDivider />
            <ProjectLastSection />
        </Box>
    )
}

export default ProjectsPage