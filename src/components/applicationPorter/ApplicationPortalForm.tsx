import { useContext } from "react";
import { ApplicationPortalContext } from "../../../store/UI-contexts/ApplicationPortalContext";
import OutlinedInputErrorMessage from "../landingPage/OutlinedInputErrorMessage";
import AuthOutlinedInput from "../AuthOutlinedInput";
import MainButton from "../MainButton";

import { CircularProgress, Box, Typography } from "@mui/material";

// Correct icons
import {
    BadgeOutlined,           // SSN (ID-related)
    CalendarMonthOutlined,   // Birthday
    LocationOnOutlined       // Zip Code
} from "@mui/icons-material";

import theme from "../../../store/themContext";

export default function ApplicationPortalForm() {
    const { applicationPortalForm, onApplicationSubmit } =
        useContext(ApplicationPortalContext);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = applicationPortalForm;

    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onApplicationSubmit)}
            sx={{ display: "flex", flexDirection: "column",width:"100%" }}
        >
            {/* SSN Field */}
            <Typography
                sx={{
                    fontSize: { xs: "0.85rem", sm: "1rem", md: "1.1rem" },
                    fontWeight: 600,
                    color: theme.customStyles.text.white,
                }}
            >
                Social Security Number
            </Typography>

            <AuthOutlinedInput   AdornmentPosition="end" placeHolder="Enter your SSN" Icon={BadgeOutlined}
                type="number"  {...register("socialSecurityNumber")} color=""
            />

            <OutlinedInputErrorMessage  errors={errors?.socialSecurityNumber} color="error" variant="caption" >
                {errors?.socialSecurityNumber?.message}
            </OutlinedInputErrorMessage>

            {/* Birthday Field */}
            <Typography  sx={{
                    fontSize: { xs: "0.85rem", sm: "1rem", md: "1.1rem" },
                    fontWeight: 600,
                   color: theme.customStyles.text.white,
                }} >
                Birthday
            </Typography>

            <AuthOutlinedInput  AdornmentPosition="end"  placeHolder="Birth Day (YYYYMMDD)"  Icon={CalendarMonthOutlined}
                type="number"
                {...register("birthDay")}
            />
            <OutlinedInputErrorMessage errors={errors?.birthDay}  color="error"  variant="caption"  >
                {errors?.birthDay?.message}
            </OutlinedInputErrorMessage>

            {/* Zip Code */}
            <Typography sx={{
                    fontSize:{ xs: "0.85rem", sm: "1rem", md: "1.1rem" },
                    fontWeight: 600,
                     color: theme.customStyles.text.white,
                }}
            >
                Zip Code
            </Typography>

            <AuthOutlinedInput AdornmentPosition="end"  placeHolder="Zip Code"Icon={LocationOnOutlined} 
             type="number"
                {...register("zipCode")}
            />
            <OutlinedInputErrorMessage   errors={errors?.zipCode} color="error" variant="caption">
                {errors?.zipCode?.message}
            </OutlinedInputErrorMessage>

            {/* Submit Button */}
            <MainButton    isActive={true}type="submit"  disabled={isSubmitting} variant="contained">
                {isSubmitting ? (
                    <CircularProgress size={20} sx={{ color: "white" }} />
                ) : (
                    "Submit"
                )}
            </MainButton>
        </Box>
    );
}
