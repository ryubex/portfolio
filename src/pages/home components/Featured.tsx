import { Box, Button, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";

import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../data/projects";

function Featured() {
    return (
        <Box
            component="section"
            sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                px: {
                    xs: 3,
                    sm: 5,
                    md: 8
                },
                pt: {
                    xs: 2,
                    md: 6
                },
                pb: {
                    xs: 3,
                    md: 6
                }
            }}
        >

            <Box
                sx={{
                    width: "100%",
                    maxWidth: "1400px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "stretch",
                    gap: 3,
                    borderRadius: "16px",
                    py: 4
                }}
            >

                {/* Featured Projects Header */}
                <Box
                    sx={{
                        gap: 0
                    }}
                >
                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "var(--font-heading)",
                            fontSize: {
                                xs: "32px",
                                sm: "38px",
                                md: "46px"
                            },
                            fontWeight: 600,
                            lineHeight: 1.1,
                            letterSpacing: "-1.5px",
                            color: "#1B1B1E",
                        }}
                    >
                        Featured Projects
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-end",
                            gap: 2,
                            flexWrap: "wrap"
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "var(--font-body)",
                                fontSize: "20px",
                                lineHeight: 1.7,
                                color: "#47464A",
                                maxWidth: "700px"
                            }}
                        >
                            Deep dive into real-world applications featuring
                            responsive layouts, cart state machines, and
                            real-time movie API queries.
                        </Typography>

                        <Button
                            component= {NavLink}
                            to= '/projects'
                            sx={{
                                flexShrink: 0,
                                whiteSpace: "nowrap",
                                mb: 0.5,
                                color: "#005AC2"
                            }}
                        >
                            Explore all projects →
                        </Button>
                    </Box>
                </Box>

                {/* Project Cards Grid */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "repeat(2, 1fr)"
                        },
                        gap: 3,
                        mt: 2
                    }}
                >
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            {...project}
                        />
                    ))}
                </Box>

            </Box>
        </Box>
    );
}

export default Featured;
