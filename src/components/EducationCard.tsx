import { Box, Typography, Chip } from "@mui/material"

import type { Education } from "../data/experience"
import BaseCard from "./common/BaseCard"

interface EducationCardProps {
    education: Education
}

function EducationCard({ education }: EducationCardProps) {
    return(
        <BaseCard
            sx={{
                p: 3.75
            }}
        >
            {/* Degree Program */}
            <Typography component= 'h3'>
                {education.degree}
            </Typography>

            <Typography>
                {education.institution}
            </Typography>

            <Typography>
                {education.description}
            </Typography>

            {/* Coursework */}
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1
                }}
            >
                {education.coursework.map((item) => (
                    <Chip key= {item} label= {item}/>
                ))}
            </Box>

            {/* Takeaway */}
            <Box
                sx={{
                    mt: 'auto',
                    pt: 3
                }}
            >
                {education.takeaway}
            </Box>
        </BaseCard>
    )
}

export default EducationCard