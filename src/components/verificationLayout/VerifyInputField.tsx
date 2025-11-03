import { OutlinedInput, InputAdornment } from "@mui/material";
import theme from "../../../store/themContext";

export default function VerifyInputField({ AdornmentPosition, placeHolder, Icon, ...props }) {
  return (
    <OutlinedInput
      sx={{
        '& .MuiOutlinedInput-input': {
          '&:focus': {
            bgcolor: theme.palette.customButton.focus,
            borderBlockColor: theme.palette.customButton.main
          },
        },
        '& .MuiOutlinedInput-notchedOutline': {
          '&:focus': {
            borderColor: theme.palette.customButton.focus,
          },
        },
      }}
      placeholder={placeHolder}
      {...props}
      endAdornment={
        <InputAdornment position={AdornmentPosition}>
          {Icon && <Icon />}
        </InputAdornment>
      }
    />
  );
}