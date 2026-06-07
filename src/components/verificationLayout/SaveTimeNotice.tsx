import { Box,Typography } from "@mui/material";
import theme from "../../../store/themContext";
import ErrorIcon from '@mui/icons-material/Error';

export default function SaveTimeNotice() {
    return                 <Box
                    display="flex"
                    flexDirection="row"
                    gap={3}
                    alignItems="center"
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        background: `linear-gradient(135deg, ${theme.palette.primary.light}15, ${theme.palette.secondary.light}15)`,
                        border: `1px solid ${theme.palette.primary.light}30`,
                        boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
                    }}
                >
                    <ErrorIcon
                        sx={{
                            color:"black",
                            fontSize: { xs: '2rem', md: '2.5rem' },
                            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.1))"
                        }}
                    />
                    <Typography
                        variant="h6"
                        sx={{
                            fontSize: { xs: '1rem', sm: '1.1rem', md: "1.25rem" },
                            fontWeight: 600,
                            color: "primary.dark",
                            textShadow: "0 1px 2px rgba(0,0,0,0.05)"
                        }}
                    >
                        save time by registering your private device
                    </Typography>
                </Box>
}