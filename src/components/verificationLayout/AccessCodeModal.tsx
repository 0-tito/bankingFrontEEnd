import React from 'react';
import {
  Modal,
  Grid,
  Typography,
  IconButton,
  Button,
  Box,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Close,
  CheckCircle,
  Info
} from '@mui/icons-material';

interface AccessCodeModalProps {
  open: boolean;
  onClose: () => void;
}

const AccessCodeModal: React.FC<AccessCodeModalProps> = ({ open, onClose }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2
      }}
    >
      <Box
        sx={{
          width: { xs: '95%', sm: '80%', md: '60%', lg: '40%' },
          maxWidth: 500,
          bgcolor: 'white',
          borderRadius: 3,
          boxShadow: 24,
          p: { xs: 2, sm: 3, md: 4 }
        }}
      >
        <Grid container spacing={2}>
          
          {/* Row 1: Header with title and close button */}
          <Grid item xs={12} sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              {/* Left text - 80% width */}
              <Typography 
                variant="h6" 
                sx={{ 
                  width: '80%',
                  fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.5rem' },
                  fontWeight: 600
                }}
              >
                didn't get access code?
              </Typography>
              
              {/* Right X icon - 20% width */}
              <Box sx={{ width: '20%', display: 'flex', justifyContent: 'flex-end' }}>
                <IconButton 
                  onClick={onClose}
                  sx={{
                    color: 'text.secondary',
                    '&:hover': {
                      backgroundColor: 'action.hover',
                      color: 'text.primary'
                    }
                  }}
                >
                  <Close />
                </IconButton>
              </Box>
            </Box>
          </Grid>

          {/* Row 2: "make sure" text */}
          <Grid item xs={12} sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
            <Typography 
              variant="body1"
              sx={{ 
                width: '30%',
                fontSize: { xs: '0.9rem', sm: '1rem' },
                color: 'text.secondary',
                fontWeight: 500
              }}
            >
              make sure
            </Typography>
          </Grid>

          {/* Row 3: Phone number check */}
          <Grid item xs={12} sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
            <Box display="flex" alignItems="center" gap={2}>
              <CheckCircle 
                sx={{ 
                  color: 'success.main',
                  fontSize: { xs: '1.2rem', sm: '1.5rem' }
                }} 
              />
              <Typography 
                variant="body2"
                sx={{ 
                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                  flex: 1
                }}
              >
                your email is correct
              </Typography>
            </Box>
          </Grid>

          {/* Row 4: Private numbers check */}
          <Grid item xs={12} sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
            <Box display="flex" alignItems="center" gap={2}>
              <Info 
                sx={{ 
                  color: 'info.main',
                  fontSize: { xs: '1.2rem', sm: '1.5rem' }
                }} 
              />
              <Typography 
                variant="body2"
                sx={{ 
                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                  flex: 1
                }}
              >
                your phone is not blocking calls from private numbers
              </Typography>
            </Box>
          </Grid>

          {/* Row 5: Wait time */}
          <Grid item xs={12} sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
            <Box display="flex" alignItems="center" gap={2}>
              <CheckCircle 
                sx={{ 
                  color: 'success.main',
                  fontSize: { xs: '1.2rem', sm: '1.5rem' }
                }} 
              />
              <Typography 
                variant="body2"
                sx={{ 
                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                  flex: 1
                }}
              >
                you give it a minute
              </Typography>
            </Box>
          </Grid>

          {/* Row 6: Action buttons */}
          <Grid item xs={12} sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
            <Box 
              display="flex" 
              justifyContent={isMobile ? "center" : "flex-end"}
              gap={2}
              flexDirection={isMobile ? "column" : "row"}
            >
              <Button
                variant="outlined"
                onClick={onClose}
                sx={{
                  minWidth: { xs: '100%', sm: 'auto' },
                  px: 3
                }}
              >
                cancel
              </Button>
              <Button
                variant="contained"
                sx={{
                  minWidth: { xs: '100%', sm: 'auto' },
                  px: 3
                }}
              >
                resend verification code
              </Button>
            </Box>
          </Grid>

        </Grid>
      </Box>
    </Modal>
  );
};

export default AccessCodeModal;