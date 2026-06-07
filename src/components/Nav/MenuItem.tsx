import { Grid, Box, Typography, IconButton } from "@mui/material";

interface menuItemType  {
  handleAddClick: (rowNumber: number) => void;
  rowNumber: number;
  menuItemText: string;
  iconIsActive?: boolean;
  Icon: React.ElementType | undefined;
  disabled?: boolean;
  [key: string]: any;
}

export default function MenuItem({
  iconIsActive = false,
  Icon,
  menuItemText,
  handleAddClick,
  rowNumber,
  disabled = false
}: menuItemType) {

  return (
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

          // Disable hover if disabled
          ...(disabled
            ? {
                opacity: 0.5,
                pointerEvents: "none",
                cursor: "not-allowed",
              }
            : {
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: "grey.300",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }
              }),
        }}
      >
        {/* Left Typography */}
        <Typography
          variant="h6"
          sx={{
            width: "80%",
            fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.25rem' },
            fontWeight: 600,
            color: "text.primary"
          }}
        >
          {menuItemText}
        </Typography>

        {/* Right Icon */}
        {iconIsActive && (
          <Box
            sx={{
              width: "20%",
              display: "flex",
              justifyContent: "flex-end"
            }}
          >
            <IconButton
              disabled={disabled}
              onClick={() => handleAddClick(rowNumber)}
              sx={{
                color: disabled ? "grey.500" : "primary.main",
                transition: "all 0.2s ease-in-out",
                "&:hover": !disabled && {
                  backgroundColor: "primary.light",
                  color: "white",
                  transform: "scale(1.1)"
                },
                fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2rem" }
              }}
            >
              <Icon />
            </IconButton>
          </Box>
        )}
      </Box>
    </Grid>
  );
}
