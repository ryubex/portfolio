import { Box, Stack, Typography } from "@mui/material"
import { PiStackSimpleBold, PiBracketsCurlyBold } from "react-icons/pi"
import { MdJavascript, MdCss, MdHtml } from "react-icons/md"
import { HiOutlineSwatch } from "react-icons/hi2"
import { TbArrowsLeftRight } from "react-icons/tb"

function Technologies() {


    const tools = [
        { name: "React", icon: PiStackSimpleBold, color: '#005AC2' },
        { name: "TypeScript", icon: PiBracketsCurlyBold, color: '#005AC2' },
        { name: "JavaScript ES6+", icon: MdJavascript, color: '#005AC2' },
        { name: "Tailwind CSS", icon: MdCss, color: '#005AC2' },
        { name: "HTML5", icon: MdHtml, color: '#005AC2' },
        { name: "CSS3 Modules", icon: HiOutlineSwatch, color: '#005AC2' },
        { name: "REST APIs", icon: TbArrowsLeftRight, color: '#005AC2' }
    ]

    return(
        <Box
            component= 'section'
            sx={{
                width: '100%',
                minHeight: {
                    xs: 'auto',
                    md: 'auto'
                },
                display: 'flex',
                alignItems: {
                    xs: 'center',
                    md: "flex-start"
                },
                justifyContent: 'center',
                px: {
                    xs: 3,
                    sm: 5,
                    md: 8
                },
                pt: {
                    xs: 4,
                    md: 8
                },
                pb: {
                    xs: 5,
                    md: 8
                }
            }}
        >

            <Box
                sx={{
                    width: '100%',
                    maxWidth: '1400px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    gap: '3',
                    bgcolor: '#F1EDF1',
                    borderRadius: '16px',
                    px: 4,
                    py: 4,
                }}
            >

                {/* Technology Top Half */}
                <Box
                    sx={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }} 
                >
                    <Box>
                        <Typography
                            sx={{
                                color: '#005AC2',
                                fontFamily: 'var(--font-sub)',
                                fontSize: '16px',
                                fontWeight: 550,
                                letterSpacing: '0.6px',
                                lineHeight: 1.2
                            }}
                        >
                            PRODUCTION TOOLING
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: 'var(--font-body)',
                                fontSize: '22px',
                                fontWeight: 550,
                                lineHeight: 1.7,
                                color: '#1B1B1E',
                                maxWidth: '580px',
                                mt: -0.5,
                                mb: 2.5
                            }} 
                        >
                            Core Technologies & Standards
                        </Typography>
                    </Box>

                    <Typography
                        sx={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '18px',
                        lineHeight: 1.7,
                        color: '#47464A',
                        width: '500px',
                        maxWidth: '580px',
                        mb: 2.5
                    }} 
                    >
                        Strictly structured components, functional programming
                        pattern, and performant state orchestration.
                    </Typography>
                </Box>

                {/* Technology Tools Used / Bottom Half */}
                <Stack
                    direction= "row"
                    spacing= {1.2}
                    useFlexGap
                    sx={{ 
                        flexWrap: 'wrap',
                        width: '100%'
                    }}
                >

                    {tools.map((tech) => {
                        const Icon = tech.icon;

                        return (
                            <Box
                                key={tech.name}
                                sx={{
                                    flex: '1 1 0',
                                    minWidth: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    bgcolor: '#FFFFFE',
                                    color: '#1B1B1E',
                                    px: 3,
                                    py: 1.6,
                                    borderRadius: '12px',
                                    fontFamily: 'var(--font-sub)',
                                    fontSize: '16px',
                                    fontWeight: 500,
                                }}
                            >
                                <Icon size={20} color={tech.color} />
                                {tech.name}
                            </Box>
                        );
                    })}
                    
                </Stack>

            </Box>
        </Box>
    )
}

export default Technologies