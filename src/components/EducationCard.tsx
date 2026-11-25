
import { Box, Chip, Typography } from "@mui/material";

import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import MemoryOutlinedIcon from "@mui/icons-material/MemoryOutlined";

import type { Education } from "../data/experience";
import BaseCard from "./common/BaseCard";

interface EducationCardProps {
    education: Education;
}

function EducationCard({ education }: EducationCardProps) {

    return (
        <BaseCard
            sx={{
                p: {
                    xs: 3,
                    sm: 3.5,
                    md: 3.75
                }
            }}
        >

            {/* Top Row: Category & Graduation Date */}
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
                    icon={<SchoolOutlinedIcon />}
                    label="Degree Program"
                    size="small"
                    sx={{
                        bgcolor: "#DCE5FF",
                        color: "#173A77",
                        fontFamily: "var(--font-sub)",
                        fontSize: "14px",
                        px: 1,
                        height: 30,

                        "& .MuiChip-icon": {
                            color: "#173A77",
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
                    {education.graduationDate}
                </Typography>

            </Box>

            {/* Degree Title */}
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
                    lineHeight: 1.3,
                    letterSpacing: "-0.5px",
                    color: "#1B1B1E",
                    mb: 0.5
                }}
            >
                {education.degree}
            </Typography>

            {/* Institution */}
            <Typography
                sx={{
                    fontFamily: "var(--font-body)",
                    fontSize: {
                        xs: "17px",
                        md: "19px"
                    },
                    fontWeight: 500,
                    lineHeight: 1.5,
                    color: "#005AC2",
                    mb: 1.5
                }}
            >
                {education.institution}
            </Typography>

            {/* Description */}
            <Typography
                sx={{
                    fontFamily: "var(--font-body)",
                    fontSize: {
                        xs: "15px",
                        md: "18px"
                    },
                    lineHeight: 1.75,
                    color: "#45404A",
                    mb: 2
                }}
            >
                {education.description}
            </Typography>

            {/* Coursework Heading */}
            <Typography
                sx={{
                    fontFamily: "var(--font-sub)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#343139",
                    mb: 0.75
                }}
            >
                KEY COURSEWORK & ACADEMIC FOCUS
            </Typography>

            {/* Coursework Chips */}
            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1
                }}
            >

                {education.coursework.map((item) => (
                    <Chip
                        key={item}
                        label={item}
                        size="small"
                        sx={{
                            bgcolor: "#F0EDF2",
                            color: "#343139",
                            fontFamily: "var(--font-sub)",
                            fontSize: 13,
                            height: 28,
                            borderRadius: "10px",
                            px: 1
                        }}
                    />
                ))}

            </Box>

            {/* Bottom Takeaway */}
            <Box
                sx={{
                    mt: "auto",
                    pt: 3
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        bgcolor: "#F5F1F6",
                        borderRadius: "12px",
                        p: 2
                    }}
                >

                    <MemoryOutlinedIcon
                        sx={{
                            color: "#005AC2",
                            fontSize: 28,
                            flexShrink: 0
                        }}
                    />

                    <Typography
                        sx={{
                            fontFamily: "var(--font-body)",
                            fontSize: {
                                xs: "14px",
                                md: "16px"
                            },
                            lineHeight: 1.65,
                            color: "#45404A"
                        }}
                    >
                        {education.takeaway}
                    </Typography>

                </Box>
            </Box>

        </BaseCard>
    );
}

export default EducationCard;
