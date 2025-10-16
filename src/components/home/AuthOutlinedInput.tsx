import { OutlinedInput, InputAdornment, } from "@mui/material";
import { LockOutlined, PersonOutline , EmailOutlined, PhoneIphoneOutlined, LockResetOutlined} from "@mui/icons-material";

export default function AuthOutlinedInput({AdornmentPosition, placeHolder,Icon,...props}){
    return  <OutlinedInput
        placeholder={placeHolder}
        {...props}
        endAdornment={
          <InputAdornment position={AdornmentPosition}>
            {<Icon />}
          </InputAdornment>
        }
      />
}