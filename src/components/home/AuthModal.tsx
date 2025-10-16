import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import { useState } from 'react';
import LoginForm from './LoginForm';
import  SignUpForm from './SignUpForm';
import theme from '../../../store/themContext';

const style = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: {xs:"60%",sm:400} ,
  bgcolor: theme.palette.primary.main,
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

export default function AuthModal({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
   const [openSignUp, setOpenSignUp] = useState(false);
  const handleClose = () => setOpen(false);
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="parent-modal-title"
      aria-describedby="parent-modal-description"
    >
      <Box sx={style}>
       {!openSignUp ? <LoginForm setOpenSignUp={setOpenSignUp} /> : <SignUpForm setOpenSignUp={setOpenSignUp} /> }
      </Box>
    </Modal>
  );
}
