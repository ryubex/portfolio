
import { Box, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

interface BaseCardProps {
    children: ReactNode;
    sx?: SxProps<Theme>;
}

function BaseCard({ children, sx }: BaseCardProps) {
    return (
        <Box
            sx={[
                {
                    display: "flex",
                    flexDirection: "column",
                    width: "100%",
                    height: "100%",
                    minWidth: 0,
                    boxSizing: "border-box",
                    overflow: "hidden",
                    borderRadius: "20px",
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #EEEAF0"
                },
                ...(Array.isArray(sx) ? sx : [sx ?? {}])
            ]}
        >
            {children}
        </Box>
    );
}

export default BaseCard;
