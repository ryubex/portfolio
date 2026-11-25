
import { Box, Typography, Chip } from "@mui/material";

import EducationCard from "../../components/EducationCard";
import ExperienceCard from "../../components/ExperienceCard";

import {
    experiences,
    education
} from "../../data/experience";

function Experience() {

    return (
        <Box
            sx={{
                width: "100%",
                boxShadow: "none",
                py: {
                    xs: 3,
                    sm: 4,
                    md: 5
                }
            }}
        >

            {/* Header Section */}
            <Box
                sx={{
                    width: "100%",
                    boxSizing: "border-box",
                    px: {
                        xs: 2,
                        sm: 3
                    },
                    display: "flex",
                    flexDirection: "column",
                    gap: 3
                }}
            >

                {/* Header */}
                <Box sx={{ width: "100%" }}>

                    {/* Top Header */}
                    <Typography
                        sx={{
                            color: "#005AC2",
                            fontFamily: "var(--font-sub)",
                            fontSize: "16px",
                            fontWeight: 600,
                            letterSpacing: "0.6px",
                            lineHeight: 1.2
                        }}
                    >
                        Background & Track Record
                    </Typography>

                    {/* Bottom Header */}
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: {
                                xs: "column",
                                sm: "row"
                            },
                            justifyContent: "space-between",
                            alignItems: {
                                xs: "flex-start",
                                sm: "center"
                            },
                            gap: 2
                        }}
                    >
                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: "var(--font-heading)",
                                fontSize: {
                                    xs: "32px",
                                    sm: "38px",
                                    md: "48px"
                                },
                                fontWeight: 600,
                                lineHeight: 1.1,
                                letterSpacing: "-1.5px",
                                color: "#1B1B1E",
                                mb: 1
                            }}
                        >
                            Education & Experience
                        </Typography>

                        <Chip
                            label="Academic & Internship Foundation"
                            size="small"
                            icon={
                                <Box
                                    sx={{
                                        width: 9,
                                        height: 9,
                                        borderRadius: "50%",
                                        bgcolor: "#087985"
                                    }}
                                />
                            }
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 1,
                                px: 2,
                                py: 1,
                                bgcolor: "#FBF9FD",
                                width: "fit-content",
                                fontSize: 16,
                                fontFamily: "var(--font-sub)",
                                color: "#45404A",
                                whiteSpace: "nowrap",
                                letterSpacing: "0.05em"
                            }}
                        />
                    </Box>

                </Box>

                {/* Education & Experience Cards */}
                <Box
                    sx={{
                        display: "grid",
                        width: "100%",
                        gridTemplateColumns: {
                            xs: "minmax(0, 1fr)",
                            md: "minmax(0, 1.4fr) minmax(0, 1fr)"
                        },
                        gap: {
                            xs: 2.5,
                            md: 3.5
                        },
                        alignItems: "stretch"
                    }}
                >

                    <EducationCard education={education} />

                    {experiences.map((item) => (
                        <ExperienceCard
                            key={`${item.title}-${item.date}`}
                            experience={item}
                        />
                    ))}

                </Box>

            </Box>

        </Box>
    );
}

export default Experience;
