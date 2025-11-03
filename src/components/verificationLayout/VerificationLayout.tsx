import { Grid, Typography } from "@mui/material";
import { useEffect, useState, useContext } from "react";
import { z } from "zod";
import theme from "../../../store/themContext";

import VerificationHeader from "./VerificationHeader";
import VerificationMessage from "./VerificationMessage";
import VerificationForm from "./VerificationForm";
import DidntGetCode from "./DidntGetCode";
import SaveTimeNotice from "./DeviceExplanation";
import DeviceExplanation from "./SaveTimeNotice";
import RegisterButton from "./RegisterButton";
import GoBack from "./GoBack";
import AccessCodeModal from "./AccessCodeModal";
import { verificationSchema } from "../../util/verificationSchema";
import { VerificationContext } from "../../../store/UI-contexts/verificationContext";

function VerificationLayout() {

  const { verificationState,handleRegisterClick } = useContext(VerificationContext)
  const {  verificationCode ,error, loading, openModal} = verificationState
    return (

        <Grid
            container
            spacing={3}
            sx={{
                padding: 3,
                pt: { xs: 10, md: 12 },
                margin: "auto",
                width: { xs: "95%", md: "74%" },
                background: theme.customStyles.card.background,
                borderRadius: theme.customStyles.card.borderRadius,
                boxShadow: theme.customStyles.card.boxShadow,
                minHeight: "100vh",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Grid item xs={12}>
                <VerificationHeader />
            </Grid>

            <Grid item xs={12} sx={{ width: { xs: "100%", md: "70%" }, mx: "auto" }}>
                <VerificationMessage />

            </Grid>

            {/* ✅ Input field controlled by parent */}
            <Grid item xs={12} sx={{ width: { xs: "100%", md: "70%" }, mx: "auto" }}>
                <VerificationForm
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value)}
                    error={error}
                />
            </Grid>

            {/* ✅ Modal appears when validation fails */}
            <AccessCodeModal open={openModal} onClose={() => setOpenModal(false)} />

            <Grid item xs={12}>
                <DidntGetCode />
            </Grid>

            <Grid item xs={12} sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
                <DeviceExplanation />
            </Grid>

            <Grid item xs={12} sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
                <SaveTimeNotice />
            </Grid>

            {/* ✅ Button triggers validation */}
            <Grid item xs={12} sx={{ width: { xs: "100%", md: "70%" }, mx: "auto" }}>
                <RegisterButton onClick={handleRegisterClick} loading={loading} />
            </Grid>

            <Grid item xs={12}>
                <GoBack onClick={handleRegisterClick}  loading={loading}/>
            </Grid>
        </Grid>
    );
}

export default VerificationLayout;
