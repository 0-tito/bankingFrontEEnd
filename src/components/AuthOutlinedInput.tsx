import { OutlinedInput, InputAdornment } from "@mui/material";
import theme from "../../store/themContext";
// import { LockOutlined, PersonOutline, EmailOutlined, PhoneIphoneOutlined, LockResetOutlined } from "@mui/icons-material";


interface AuthOutlinedInputProps {
  AdornmentPosition: "start" | "end";
  placeHolder: string;
  Icon?: React.ElementType;
  [key: string]: any
}

export default function AuthOutlinedInput({ AdornmentPosition, placeHolder, Icon, ...props }:
   AuthOutlinedInputProps) {
  return (
    <OutlinedInput
      sx={{
        border:`1px solid ${theme.customStyles.text.white}`,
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