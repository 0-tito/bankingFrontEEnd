import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { useContext  } from 'react';
import LoginForm from './LoginForm';
import  SignUpForm from './SignUpForm';
import theme from '../../../store/themContext';
import { LandingContext } from '../../../store/UI-contexts/landingContext';

const style : {
  position: string,
  top: string, 
  left: string,
  transform: string,
  width: object,
  bgcolor:string,
  borderRadius:number,
  boxShadow: number,
  p: number
} = {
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

export default function AuthModal(){
   const { openModal, openSignUp ,setOpenSignUp, handleCloseModal} = useContext(LandingContext)

  return (
    <Modal
      open={openModal} onClose={handleCloseModal}
      aria-labelledby="parent-modal-title"
      aria-describedby="parent-modal-description"
    >
      <Box sx={style}>
       {!openSignUp ? <LoginForm setOpenSignUp={setOpenSignUp} /> : <SignUpForm/> }
      </Box>
    </Modal>
  );
}
