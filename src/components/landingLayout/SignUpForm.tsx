import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Box,Typography,OutlinedInput, InputAdornment,
  CircularProgress,Button } from "@mui/material";
import { createAccountSchema } from "../../util/createAccountSchema";
import { LockOutlined, PersonOutline , EmailOutlined, PhoneIphoneOutlined, LockResetOutlined} from "@mui/icons-material";
import MainButton from "../MainButton";
import theme from "../../../store/themContext";
import OutlinedInputErrorMessage from "./OutlinedInputErrorMessage";
import AuthOutlinedInput from "./AuthOutlinedInput";
import { LandingContext } from "../../../store/UI-contexts/landingContext";
import { useContext } from "react";


export default function  SignUpForm() {

  const { signupForm, onSignUpSubmit, setOpenLogin,setOpenSignUp } = useContext(LandingContext);

  if (!signupForm || !signupForm.formState) {
  return <div>Loading form...</div>;
}
  const { register, handleSubmit, formState: { errors, isSubmitting } } = signupForm; 

     
  return <Box
      component="form"
      onSubmit={handleSubmit(onSignUpSubmit)}
      sx={{
        display: "flex",
        flexDirection: "column",
    justifyContent: "space-between",
        gap: 2.5,
        p: 3,
        borderRadius: 2,
        mx: "auto",
      }}
    >
      <Typography variant="h5" fontWeight={700} textAlign="center">
        Create Account
      </Typography>

     {/* Username */}
<AuthOutlinedInput placeHolder="UserName" AdornmentPosition="end" Icon={PersonOutline} {...register("userName")}/>
<OutlinedInputErrorMessage errors={errors?.userName} color="error" variant="caption">
  {errors?.userName?.message}
</OutlinedInputErrorMessage>

{/* Email */}
<AuthOutlinedInput placeHolder="Gmail Address" AdornmentPosition="end" Icon={EmailOutlined}  {...register("email")}/>
<OutlinedInputErrorMessage errors={errors?.email} color="error" variant="caption">
  {errors?.email?.message}
</OutlinedInputErrorMessage>

{/* Phone Number */}
<AuthOutlinedInput placeHolder="Phone Number (e.g. +1234567890)" AdornmentPosition="end" Icon={PhoneIphoneOutlined} {...register("phoneNumber")}/>
<OutlinedInputErrorMessage errors={errors?.phoneNumber}  color="error" variant="caption">
  {errors?.phoneNumber?.message}
</OutlinedInputErrorMessage>

{/* Password */}
<AuthOutlinedInput placeHolder="Password" AdornmentPosition="end" Icon={LockOutlined} type="password" {...register("password")}/>
<OutlinedInputErrorMessage  errors={errors?.password}  color="error" variant="caption"> 
    {errors?.password?.message}
</OutlinedInputErrorMessage>

{/* Confirm Password */}
<AuthOutlinedInput placeHolder="Confirm Password"  AdornmentPosition="end"  Icon={LockResetOutlined}  type="password" {...register("confirmPassword")} />
<OutlinedInputErrorMessage errors={errors?.confirmPassword} color="error" variant="caption"
>
{errors?.confirmPassword?.message}
</OutlinedInputErrorMessage>

      {/* Submit Button */}
      <MainButton isActive={true} type="submit"  disabled={isSubmitting}  variant="contained" >
        {isSubmitting ? (
          <CircularProgress size={20} sx={{ color: "white" }} />
        ) : (
          "Create Account"
        )}
      </MainButton>
      <Button onClick={() => {
        setOpenLogin(true)
        setOpenSignUp(false)
      }} sx={{ color: theme.palette.customButton.main }}>
         login </Button>
    </Box>
}