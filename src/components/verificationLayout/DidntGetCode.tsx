import { Typography, Box } from "@mui/material"
// import theme from "../../../store/themContext"

export default function DidntGetCode() {
    return                <Typography
                    variant="body1"
                    textAlign="center"
                    sx={{
                        fontSize: { xs: '0.875rem', sm: '1rem', md: '1.1rem' },
                        color: "text.secondary",
                        cursor: "pointer",
                        '&:hover': {
                            color: "primary.main",
                            textDecoration: "underline"
                        },
                        transition: "color 0.2s ease"
                    }}
                >
                    didn't get the access code? <Box component="span" sx={{ fontWeight: 700 }}>Resend</Box>
                </Typography>
}