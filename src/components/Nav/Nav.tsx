import React from 'react';
import { 
  Box, 
  Grid, 
  Typography, 
  IconButton,
  useTheme,
  useMediaQuery 
} from "@mui/material";
import { Add } from "@mui/icons-material";

export default function Nav() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleAddClick = (rowNumber: number) => {
    console.log(`Add button clicked for row ${rowNumber}`);
    // Add your click handler logic here
  };

  return (
    <Box 
      width={{ xs: "95%", sm: "90%", md: "85%" }} 
      bgcolor={"grey.200"} 
      height={"100vh"}
      sx={{ p: { xs: 1, sm: 2, md: 3 } }}
    >   
      <Typography 
        variant="h4" 
        sx={{ 
          mb: 3, 
          textAlign: "center",
          fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' }
        }}
      >
        welcome to the NavBar section
      </Typography>

      <Grid  spacing={2}>
        {/* Row 1 */}
        <Grid item xs={12}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            sx={{
              border: "2px solid white",
              borderRadius: 2,
              p: { xs: 1, sm: 2 },
              transition: "all 0.3s ease-in-out",
              '&:hover': {
                backgroundColor: "grey.300",
                transform: "translateY(-2px)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
              },
              cursor: "pointer"
            }}
          >
            {/* Left Typography - 80% */}
            <Typography 
              variant="h6"
              sx={{ 
                width: "80%",
                fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.25rem' },
                fontWeight: 600,
                color: "text.primary"
              }}
            >
              Main Navigation Item
            </Typography>
            
            {/* Right + Icon - 20% */}
            <Box 
              sx={{ 
                width: "20%", 
                display: "flex", 
                justifyContent: "flex-end" 
              }}
            >
              <IconButton 
                onClick={() => handleAddClick(1)}
                sx={{
                  color: "primary.main",
                  '&:hover': {
                    backgroundColor: "primary.light",
                    color: "white",
                    transform: "scale(1.1)"
                  },
                  transition: "all 0.2s ease-in-out",
                  fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
                }}
              >
                <Add />
              </IconButton>
            </Box>
          </Box>
        </Grid>

        {/* Rows 2-8 */}
        {[2, 3, 4, 5, 6, 7, 8].map((rowNumber) => (
          <Grid item xs={12} key={rowNumber}>
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              sx={{
                border: "2px solid white",
                borderRadius: 2,
                p: { xs: 1, sm: 2 },
                transition: "all 0.3s ease-in-out",
                '&:hover': {
                  backgroundColor: "grey.300",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                },
                cursor: "pointer"
              }}
            >
              {/* Empty Typography - 80% */}
              <Typography 
                variant="body1"
                sx={{ 
                  width: "80%",
                  fontSize: { xs: '0.8rem', sm: '1rem', md: '1.1rem' },
                  color: "text.secondary",
                  fontStyle: "italic"
                }}
              >
                {/* Empty text or you can add content here */}
              </Typography>
              
              {/* Right + Icon - 20% */}
              <Box 
                sx={{ 
                  width: "20%", 
                  display: "flex", 
                  justifyContent: "flex-end" 
                }}
              >
                <IconButton 
                  onClick={() => handleAddClick(rowNumber)}
                  sx={{
                    color: "primary.main",
                    '&:hover': {
                      backgroundColor: "primary.light",
                      color: "white",
                      transform: "scale(1.1)"
                    },
                    transition: "all 0.2s ease-in-out",
                    fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
                  }}
                >
                  <Add />
                </IconButton>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}