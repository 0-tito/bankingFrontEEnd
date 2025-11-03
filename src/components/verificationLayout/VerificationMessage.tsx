import { Typography,Box } from "@mui/material"

export default function VerificationMessage() {
    return       <Typography
                    variant="h6"
                    textAlign="center"
                    sx={{
                        fontSize: { xs: '1rem', sm: '1.25rem', md: "1.5rem" },
                        color: "text.primary",
                        fontWeight: 400,
                        lineHeight: 1.6,
                        textShadow: "0 1px 2px rgba(0,0,0,0.05)"
                    }}
                >
                    within a minute you will receive a verification code at <Box component="span" sx={{ fontWeight: 700, color: "primary.main" }}>(xxx)xxx-9416</Box>
                </Typography>
}