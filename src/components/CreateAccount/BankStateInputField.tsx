import { useContext, useState } from "react";
import OutlinedInputErrorMessage from "../landingPage/OutlinedInputErrorMessage";
import { Typography, FormControl, Select } from "@mui/material";
import theme from "../../../store/themContext";
import { LocationOnOutlined } from "@mui/icons-material";
import { ReuseableModalContext } from "../../../store/UI-contexts/ReuseableModalContext";
import US_STATES from "../../util/US_STATE";

export default function BankStateInputField({ errors, ...props }) {
  const { handleOpenModal, setModalContent } = useContext(ReuseableModalContext);
      const  [selectedState,setSelectedState] = useState("state");
  console.log(props)
  const handleOpen = () => {
    setModalContent(
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: "0.7rem",
        }}
      >
        {US_STATES.map((state) => (
          <div
            key={state.abbr}
            onClick={() => {
              props.onChange({ target: { value: state.abbr } });
              handleOpenModal(false);
            }}
            style={{
              padding: "0.9rem 1rem",
              background: theme.customStyles.card.background,
              borderRadius: "12px",
              cursor: "pointer",
              fontSize: "1rem",
              color: theme.customStyles.text.white,
            }}
          >
            {state.name}
          </div>
        ))}
      </div>
    );

    handleOpenModal(true);
  };

  return (
    <>
      <Typography
        sx={{
          fontSize: { xs: "0.85rem", sm: "1rem", md: "1.1rem" },
          fontWeight: 600,
          color: theme.customStyles.text.white,
        }}
      >
        Bank State
      </Typography>

      <FormControl fullWidth>

        {/* The Select looks normal but doesn't show the dropdown */}
        <Select
          {...props}
          onClick={handleOpen}
          open={false} // 🔥 Prevents default dropdown
          displayEmpty
          sx={{
            height: 30,
            borderRadius: "10px",
            color: theme.customStyles.text.white,
            background: theme.customStyles.card.background,
            ".MuiSvgIcon-root": {
              color: theme.customStyles.text.white,
            },
          }}
          startAdornment={<LocationOnOutlined sx={{ mr: 1 }} />}
        >
          <option value="" disabled>
            Select a State
          </option>
        </Select>
      </FormControl>

      <OutlinedInputErrorMessage
        errors={errors?.bankState}
        color="error"
        variant="caption"
      >
        {errors?.bankState?.message}
      </OutlinedInputErrorMessage>
    </>
  );
}
