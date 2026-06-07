import {
  Box,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";
import { LockOutlined, PersonOutline } from "@mui/icons-material";
import MainButton from "../MainButton";
import theme from "../../../store/themContext";
import AuthOutlinedInput from "../AuthOutlinedInput";
import OutlinedInputErrorMessage from "./OutlinedInputErrorMessage";
import { useContext } from "react";
import { LandingContext } from "../../../store/UI-contexts/landingContext";

interface type {
  setOpenSignUp: (open: boolean) => void;
}
export default function LoginForm({ setOpenSignUp } : type) {
  // const onSubmit = async (data: loginFormData) => {
  //   console.log("Form submitted:", data);
  // };

  const { onLoginSubmit, loginForm } = useContext(LandingContext)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = loginForm
  function handleNewUser() {
    setOpenSignUp(true)
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onLoginSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
    >
      <Typography>Username</Typography>
      <AuthOutlinedInput AdornmentPosition={"end"} placeHolder={"Enter your username"}
        Icon={PersonOutline}   {...register("userName")} />
      <OutlinedInputErrorMessage errors={errors?.userName}
        color="error" variant="caption">{errors?.userName?.message}</OutlinedInputErrorMessage>


      {/* Password Field */}
      <Typography>Password</Typography>
      <AuthOutlinedInput AdornmentPosition={"end"} placeHolder={"password"} Icon={LockOutlined}  {...register("password")} />
      <OutlinedInputErrorMessage errors={errors?.password} color="error" variant="caption">
        {errors?.password?.message}
      </OutlinedInputErrorMessage>

      {/* Submit Button */}
      <MainButton isActive={true} type="submit" disabled={isSubmitting} variant="contained">
        {isSubmitting ? (
          <CircularProgress size={20} sx={{ color: "white" }} />
        ) : (
          "Login"
        )}
      </MainButton>
      <Button onClick={handleNewUser} sx={{ color: theme.palette.customButton.main }}>
        signUp
      </Button>
    </Box>
  );
}
