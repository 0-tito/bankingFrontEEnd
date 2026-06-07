import Box from '@mui/material/Box';
import { useEffect, useContext, type ReactNode } from 'react';
import Modal from '@mui/material/Modal';
import theme from '../../store/themContext';
import { ReuseableModalContext } from '../../store/UI-contexts/ReuseAbleModalContxt.tsx';


const modalStyle = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',

  // 🌟 These are the styles moved from Nav's wrapper Box:
  width: { xs: "80%", sm: "90%", md: "30%" },
  bgcolor: "grey.200",
  height: "50vh",
  p: { xs: 1, sm: 2, md: 3 },

  borderRadius: theme.customStyles.card.borderRadius,
  boxShadow: theme.customStyles.card.boxShadow,
};

export default function ReuseableModal({ children } : { children: ReactNode }) {
  const { openModal, handleCloseModal } = useContext(ReuseableModalContext);

  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      aria-labelledby="parent-modal-title"
      aria-describedby="parent-modal-description"
    
    >
      <Box sx={modalStyle}>
        {children}
      </Box>
    </Modal>
  );
}


