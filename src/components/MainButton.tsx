import { Button } from "@mui/material";
import theme from "../../store/themContext";

export default function MainButton({children, isActive,...rest}) {
  return ( <> 
  { isActive && <Button
    {...rest}
      sx={{
        bgcolor: theme.palette.customButton.main,
        color: theme.palette.customButton.contrastText,
        borderRadius:"20px",
        "&:onClick": {
          bgcolor: theme.palette.customButton.light,
        },
      }}
    >
    {children}
    </Button>
}
  </>
  );
}