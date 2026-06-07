import { Box } from "react";
import { useContext } from "react";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import { AppBarContext } from "../../../store/UI-contexts/AppBarContext";


export default function LoginLogoutSwitch() {
    const { auth, handleChange } = useContext(AppBarContext);

    return <FormGroup sx={{ px: 2, py: 1 , }}>
        <FormControlLabel
            control={<Switch checked={auth} onChange={handleChange} />}
            label={auth ? "Logout" : "Login"}
            sx={{
                alignSelf: "flex-end",
                "& .MuiTypography-root": {
                    fontSize: { xs: "0.85rem", sm: "1rem" },
                },
            }}
        />
    </FormGroup>
}