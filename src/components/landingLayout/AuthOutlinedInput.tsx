import { OutlinedInput, InputAdornment } from "@mui/material";
import theme from "../../../store/themContext";
import { LockOutlined, PersonOutline, EmailOutlined, PhoneIphoneOutlined, LockResetOutlined } from "@mui/icons-material";

export default function AuthOutlinedInput({ AdornmentPosition, placeHolder, Icon, ...props }) {
  return (
    <OutlinedInput
      sx={{
        '& .MuiOutlinedInput-input': {
          '&:focus': {
            bgcolor: theme.palette.customButton.focus,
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