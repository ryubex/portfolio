
import { useState } from "react";
import { Box, Stack, Chip } from "@mui/material";

import { categories, projects } from "./data/projectsData"
import type { ProjectCategory } from "./data/projectsData"

import ProjectCard from "./subComponents/ProjectCard"
import UpcomingProjectCard from "./subComponents/UpcomingProjectCard";

function FeaturedProjects() {
    const [activeCategory, setActiveCategory] =
        useState<string>('All Projects');

    const filteredProjects = projects.filter((project) => {
        if (activeCategory === 'All Projects') {
            return true;
        }

        return project.categories.includes(
            activeCategory as ProjectCategory
        );
    });

    return (
        <Box
            component="section"
            sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                pb: {
                    xs: 3,
                    md: 6
                },
            }}
        >
            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1400px',
                    mx: 'auto',
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2
                }}
            >
                {/* Category Filters */}
                <Stack
                    direction= 'row'
                    spacing= { 1.25 }
                    useFlexGap
                    sx={{ 
                        mb: 5,
                        flexWrap: 'wrap',
                    }}
                >
                    {categories.map((category) => (
                        <Chip
                            key={category}
                            label={
                                category === 'All Projects'
                                    ? `All Projects (${projects.length})`
                                    : category
                            }
                            clickable
                            onClick={() => setActiveCategory(category)}
                            sx={{
                                px: 0.5,
                                py: 2,
                                borderRadius: 5,
                                fontSize: 14,
                                bgcolor:
                                    activeCategory === category
                                        ? '#303033'
                                        : '#F0EDF2',
                                color:
                                    activeCategory === category
                                        ? '#FFFFFF'
                                        : '#243247',
                                '&:hover': {
                                    bgcolor:
                                        activeCategory === category
                                            ? '#303033'
                                            : '#E5E1E9'
                                }
                            }}
                        />
                    ))}
                </Stack>

                {/* Project Grid */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            md: 'repeat(2, minmax(0, 1fr))',
                        },
                        gap: 3,
                        alignItems: 'stretch'
                    }}
                >
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}

                    {/* Show upcoming project only on All Projects */}
                    {activeCategory === 'All Projects' && (
                        <UpcomingProjectCard />
                    )}
                </Box>
            </Box>
        </Box>
        
    );
}

export default FeaturedProjects;
