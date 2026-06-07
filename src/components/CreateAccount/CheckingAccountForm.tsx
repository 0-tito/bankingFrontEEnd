import { useContext, useState } from "react";
import { ApplicationPortalContext } from "../../../store/UI-contexts/ApplicationPortalContext";
import OutlinedInputErrorMessage from "../landingPage/OutlinedInputErrorMessage";
import AuthOutlinedInput from "../AuthOutlinedInput";
import MainButton from "../MainButton";
import { createBankAccountContext } from "../../../store/UI-contexts/CreateBankAccountContext";
import { CircularProgress, Box, Typography } from "@mui/material";

import BankStateInputField from "./BankStateInputField";

// Correct icons
import {
    AccountBalanceOutlined,   // Bank Name
    NumbersOutlined,          // Routing Number
    BadgeOutlined,            // Account Number
    CalendarMonthOutlined     // Confirm Account Number
} from "@mui/icons-material";

import theme from "../../../store/themContext";

export default function CheckingAccountForm() {
    const { checkingAccountForm, onCheckingFormSubmit } =
    useContext(createBankAccountContext);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = checkingAccountForm;
    
    return (
        <Box
            component="form"
            onSubmit={handleSubmit(onCheckingFormSubmit)}
            sx={{
                display: "flex", flexDirection: "column", width: "100%", minheight:"100vh",
                alignItems: "center", justifyItems: "space-around"
            }}
        >
            {/* account number field */}
            <Typography
                sx={{
                    fontSize: { xs: "0.85rem", sm: "1rem", md: "1.1rem" },
                    fontWeight: 600,
                    color: theme.customStyles.text.white,
                }}
            >
                Account Number
            </Typography>
            <AuthOutlinedInput AdornmentPosition="end" placeHolder="account number" Icon={BadgeOutlined}
                type="number"  {...register("accountNumber")} color=""
            />
            <OutlinedInputErrorMessage errors={errors?.accountNumber} color="error" variant="caption" >
                {errors?.accountNumber?.message}
            </OutlinedInputErrorMessage>


            {/*confirm account number Field */}
            <Typography sx={{
                fontSize: { xs: "0.85rem", sm: "1rem", md: "1.1rem" },
                fontWeight: 600,
                color: theme.customStyles.text.white,
            }}>
                confirm account number
            </Typography>
            <AuthOutlinedInput AdornmentPosition="end" placeHolder="confrim account number" Icon={CalendarMonthOutlined}
                type="number"
                {...register("accountNumberConfirmation")}
            />
            <OutlinedInputErrorMessage errors={errors?.accountNumberConfirmation} color="error" variant="caption"  >
                {errors?.accountNumberConfirmation?.message}
            </OutlinedInputErrorMessage>

            {/* BANK NAME */}
            <Typography
                sx={{
                    fontSize: { xs: "0.85rem", sm: "1rem", md: "1.1rem" },
                    fontWeight: 600,
                    color: theme.customStyles.text.white,
                }}
            >
                Bank Name
            </Typography>

            <AuthOutlinedInput
                AdornmentPosition="end"
                placeHolder="Bank of America, Chase..."
                Icon={AccountBalanceOutlined}
                type="text"
                {...register("bankName")}
            />

            <OutlinedInputErrorMessage
                errors={errors?.bankName}
                color="error"
                variant="caption"
            >
                {errors?.bankName?.message}
            </OutlinedInputErrorMessage>

            {/* ROUTING NUMBER */}
            <Typography
                sx={{
                    fontSize: { xs: "0.85rem", sm: "1rem", md: "1.1rem" },
                    fontWeight: 600,
                    color: theme.customStyles.text.white,
                }}
            >
                Routing Number
            </Typography>

            <AuthOutlinedInput
                AdornmentPosition="end"
                placeHolder="Enter 9-digit routing number"
                Icon={NumbersOutlined}
                type="number"
                {...register("routingNumber")}
            />

            <OutlinedInputErrorMessage
                errors={errors?.routingNumber}
                color="error"
                variant="caption"
            >
                {errors?.routingNumber?.message}
            </OutlinedInputErrorMessage>

            {/* BANK STATE */}
            <Box width={"10%"}> 
                <BankStateInputField {...register("bankState")} errors={errors} /> 
                </Box>


            {/* Submit Button */}
            <MainButton isActive={true} type="submit" disabled={isSubmitting} variant="contained">
                {isSubmitting ? (
                    <CircularProgress size={20} sx={{ color: "white" }} />
                ) : (
                    "Submit"
                )}
            </MainButton>
        </Box>
    );
}