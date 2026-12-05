import { MdTerminal } from "react-icons/md";

import { Box, Typography } from "@mui/material";

function ProjectYearChip() {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        px: 1.75,
        py: 0.75,
        bgcolor: "#F1EDF1",
        borderRadius: "999px",
        width: "fit-content",
      }}
    >
        <Box
            sx={{
            width: 10,
            height: 10,
            borderRadius: "50%"
            }}
        />

        <MdTerminal />

        <Typography
            sx={{
            fontSize: 14,
            fontFamily: 'var(--font-sub)',
            color: "#45404A",
            whiteSpace: "nowrap",
            letterSpacing: "0.1em"
            }}
        > 
            INDEXED CATALOG - {' '}
            <Box component= 'span' sx={{ color: '#111111' }}>
                2026
            </Box>
        </Typography>
    </Box>
  );
};

export default ProjectYearChip;
