import { Button } from "@mui/material";
import theme from "../../store/themContext"

export default function MainButton({children,...rest}) {
  return (
    <Button
    {...rest}
      sx={{
        bgcolor: theme.palette.customButton.main,
        color: theme.palette.customButton.contrastText,
        "&:hover": {
          bgcolor: theme.palette.customButton.light,
        },
      }}
    >
    {children}
    </Button>
  );
}