import { OutlinedInput, InputAdornment } from "@mui/material";
import theme from "../../../store/themContext";


interface type {
 AdornmentPosition: "start" | "end" ;
  placeholder : string;
  Icon: React.ElementType;
  [key : string] : any;
}

export default function VerifyInputField({ AdornmentPosition , placeholder, Icon, ...props }: type) {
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
      placeholder={placeholder}
      {...props}
      endAdornment={
        <InputAdornment position={AdornmentPosition}>
          {Icon && <Icon />}
        </InputAdornment>
      }
    />
  );
}