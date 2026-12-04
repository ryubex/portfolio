import { Divider } from "@mui/material"

function SectionDivider() {
    return(
        <Divider
            sx={{
                width: "calc(100% - 30px)",
                maxWidth: "1200px",
                borderColor: "rgba(15, 23, 42, 0.10)",
                borderBottomWidth: "1px",
                mx: "auto",
            }}
        />
    )
}

export default SectionDivider