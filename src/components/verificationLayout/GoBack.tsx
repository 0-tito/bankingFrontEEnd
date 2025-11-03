import { Box,Button } from "@mui/material"


export default function GoBack({onClick, loading}) {
    return      <>
    {!loading && <Box display="flex" justifyContent="center" alignItems="center" sx={{ cursor: "pointer" }}>
                    <Button
                    onClick={ onClick}
                        variant="body1"
                        sx={{
                            ml: 1,
                            fontSize: { xs: '0.875rem', sm: '1rem' },
                            fontWeight: 500,
                            '&:hover': {
                                color: "primary.main",
                                textDecoration: "underline"
                            }
                        }}
                    >
                        no this is a public device
                    </Button>
                </Box> }
    </> 
}