import { Box, Chip, Typography } from "@mui/material";

import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";

import type { Experience } from "../data/experience"
import BaseCard from "./common/BaseCard"

interface ExperienceCardProps {
    experience: Experience;
}

function ExperienceCard({ experience }: ExperienceCardProps) {

    return (
        <BaseCard sx={{ p: { xs: 3, sm: 3.5, md: 3.75 } }}>

            {/* Top Row: Category & Date */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 2,
                    mb: 2
                }}
            >

                <Chip
                    icon={<WorkOutlineOutlinedIcon />}
                    label={experience.type}
                    size="small"
                    sx={{
                        bgcolor: "#A9EBFA",
                        color: "#004C64",
                        fontFamily: "var(--font-sub)",
                        fontSize: "14px",
                        px: 1,
                        height: 30,

                        "& .MuiChip-icon": {
                            color: "#004C64",
                            fontSize: 18
                        }
                    }}
                />

                <Typography
                    sx={{
                        fontFamily: "var(--font-sub)",
                        fontSize: 13,
                        color: "#77717D",
                        whiteSpace: "nowrap"
                    }}
                >
                    {experience.date}
                </Typography>

            </Box>

            {/* Job Title */}
            <Typography
                component="h3"
                sx={{
                    fontFamily: "var(--font-heading)",
                    fontSize: {
                        xs: "22px",
                        sm: "25px",
                        md: "28px"
                    },
                    fontWeight: 600,
                    lineHeight: 1.35,
                    letterSpacing: "-0.5px",
                    color: "#1B1B1E",
                    mb: 0.5
                }}
            >
                {experience.title}
            </Typography>

            {/* Department / Position */}
            <Typography
                sx={{
                    fontFamily: "var(--font-body)",
                    fontSize: {
                        xs: "16px",
                        md: "19px"
                    },
                    fontWeight: 500,
                    lineHeight: 1.5,
                    color: "#087985",
                    mb: 2
                }}
            >
                {experience.department}
            </Typography>

            {/* Achievements */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5
                }}
            >

                {experience.achievements.map((item, index) => (
                    <Box
                        key={`${index}-${item}`}
                        sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 1.5
                        }}
                    >

                        <CheckCircleOutlineOutlinedIcon
                            sx={{
                                color: "#0066CC",
                                fontSize: 20,
                                mt: 0.35,
                                flexShrink: 0
                            }}
                        />

                        <Typography
                            sx={{
                                fontFamily: "var(--font-body)",
                                fontSize: {
                                    xs: "15px",
                                    md: "17px"
                                },
                                lineHeight: 1.55,
                                color: "#45404A"
                            }}
                        >
                            {item}
                        </Typography>

                    </Box>
                ))}

            </Box>

            {/* Bottom Takeaway */}
            <Box
                sx={{
                    mt: "auto",
                    pt: 2
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 1.5,
                        bgcolor: "#F0EDF2",
                        borderRadius: "12px",
                        px: 2,
                        py: 2
                    }}
                >

                    <Typography
                        sx={{
                            fontFamily: "var(--font-sub)",
                            fontSize: 13,
                            color: "#343139"
                        }}
                    >
                        Takeaway
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: "var(--font-sub)",
                            fontSize: 13,
                            fontWeight: 500,
                            color: "#005AC2"
                        }}
                    >
                        {experience.takeaway}
                    </Typography>

                </Box>
            </Box>

        </BaseCard>
    );
}

export default ExperienceCard;
