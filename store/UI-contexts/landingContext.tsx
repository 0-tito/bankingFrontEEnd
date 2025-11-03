"use client";
import {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createAccountSchema } from "../../src/util/createAccountSchema";
import { loginSchema } from "../../src/util/loginSchema"
import { Login } from "@mui/icons-material";

// Types for both forms
type CreateAccountFormData = z.infer<typeof createAccountSchema>;
type LoginFormData = z.infer<typeof loginSchema>;

// Define context shape
interface LandingContextType {
  openSignUp: boolean;
  openLogin: boolean;
  openModal: boolean;
  setOpenSignUp: (open: boolean) => void;
  setOpenLogin: (open: boolean) => void;
  handleCloseModal: () => void;
  handleOpenModal: () => void;
  setOpenModal: (open: boolean) => void;

  // Login form management
  loginForm: ReturnType<typeof useForm<LoginFormData>>;
  onLoginSubmit: (data: LoginFormData) => Promise<void>;

  // Signup form management
  signupForm: ReturnType<typeof useForm<CreateAccountFormData>>;
  onSignUpSubmit: (data: CreateAccountFormData) => Promise<void>;
}



// 👇 Default values
export const LandingContext = createContext<LandingContextType>({
  openSignUp: false,
  openLogin: false,
  openModal: false,
  setOpenLogin: () => {},
  setOpenSignUp: () => {},
  handleCloseModal: () => {},
  handleOpenModal: () => {},
  setOpenModal: () => {},
  loginForm: {} as any,
  signupForm: {} as any,
  onLoginSubmit: async () => {},
  onSignUpSubmit: async () => {},
});

export default function LandingContextProvider({ children }: { children: ReactNode }) {
  const [openSignUp, setOpenSignUp] = useState(false);
  const [openLogin, setOpenLogin] = useState(false);
  const [openModal, setOpenModal] = useState(false);


  //Signup form
  const signupForm = useForm<CreateAccountFormData>({
    resolver: zodResolver(createAccountSchema),
  });

  
  const onSignUpSubmit = async (data: CreateAccountFormData) => {
    console.log("🟢 Sign Up Form submitted:", data);
     
  };

  //Login form
  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onLoginSubmit = async (data: LoginFormData) => {
    console.log("🟢 Login Form submitted:", data);
  };

useEffect(() => {
    console.log(`openMofal ${ openModal}: openLogin ${openLogin}`)
}, [openModal,openLogin])

  //Modal controls
  const handleCloseModal = () => setOpenModal(false);
  
  const handleOpenModal = () => {
   setOpenModal(true)
   setOpenLogin(true)
  }  



  const ctxValue: LandingContextType = {
    openSignUp,
    openLogin,
    openModal,
    setOpenSignUp,
    setOpenLogin,
    handleCloseModal,
    handleOpenModal,
    loginForm,
    signupForm,
    onLoginSubmit,
    onSignUpSubmit,
  };

  return (
    <LandingContext.Provider value={ctxValue}>
      {children}
    </LandingContext.Provider>
  );
}

//helper hook
export function useLandingContext() {
  return useContext(LandingContext);
}