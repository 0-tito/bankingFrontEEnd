import { Box, Typography } from "@mui/material";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import VerifyInputField from "./VerifyInputField";
import theme from "../../../store/themContext";
import { useContext } from "react";
import { VerificationContext } from "../../../store/UI-contexts/verificationContext";

// interface VerificationFormProps {
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   error?: string | null;
// }

export default function VerificationForm() {
      const { setVerificationCode,verificationState } = useContext(VerificationContext)
    const {  verificationCode ,error, } = verificationState
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 3,
        background: "white",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        border: `1px solid ${theme.palette.grey[200]}`,
      }}
    >
      <VerifyInputField
        fullWidth
        AdornmentPosition="end"
        placeholder="Enter verification code"
        variant="outlined"
        Icon={VerifiedUserIcon}
        value={verificationCode}
        onChange={setVerificationCode}
        error={!!error}
      />

      {error && (
        <Typography
          color="error"
          variant="body2"
          sx={{
            mt: 1,
            fontSize: { xs: "0.75rem", md: "0.875rem" },
            fontWeight: 500,
          }}
        >
          ⚠️ {error}
        </Typography>
      )}
    </Box>
  );
}



