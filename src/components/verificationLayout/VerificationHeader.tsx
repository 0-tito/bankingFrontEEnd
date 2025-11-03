import { Typography } from "@mui/material"
import theme from "../../../store/themContext"

export default function VerificationHeader() {
    return <Typography
        variant="h4"
        fontWeight="800"
        textAlign="center"
        sx={{
            fontSize: { xs: '1.5rem', sm: '2rem', md: '2.75rem' },
            background: `black`,
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
            mb: 2
        }}
    >
        verify information
    </Typography>
}