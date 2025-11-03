import { Typography } from "@mui/material";

export default function OutlinedInputErrorMessage({ errors, children, ...props }) {
  if (!errors) return null;

  return (
    <Typography color="error" variant="caption" {...props}>
      {children}
    </Typography>
  );
}
