import { createContext, useState, ReactNode } from "react";
import { Modal, Box } from "@mui/material";
import theme from "../../store/themContext";

export const ReuseableModalContext = createContext({
  open: false,
  handleOpenModal: (_open: boolean) => {},
  setModalContent: (_content: React.ReactNode) => {},
});

export default function ReuseableModalProvider({ children } : { children : ReactNode }) {
  const [open, setOpen] = useState(false);
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);

  const handleOpenModal = (state: boolean) => {
    setOpen(state);
  };

  return (
    <ReuseableModalContext.Provider
      value={{
        open,
        handleOpenModal,
        setModalContent,
      }}
    >
      {/* Main App */}
      {children}

      {/* Reusable Modal */}
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          backdropFilter: "blur(6px)",
          backgroundColor: "rgba(0,0,0,0.5)",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "60%", sm: "450px" },
            bgcolor: theme.customStyles.card.background,
            borderRadius: "18px",
            boxShadow: 24,
            p: 2.5,
            maxHeight: "60vh",
            overflowY: "auto",
          }}
        >
          {modalContent}
        </Box>
      </Modal>
    </ReuseableModalContext.Provider>
  );
}
