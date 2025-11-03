import {
  createContext,
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
} from "react";
import { verificationSchema } from "../../src/util/verificationSchema";
import { z } from "zod";

export const VerificationContext = createContext({
 verificationState: {},
  handleRegisterClick: () => {},
  setVerificationCode: () => {},
  setOpenModal: () => {}
});

export default function VerificationContextProvider({ children }) {
  const [verificationState, setVerificationState] = useState({
    error: "",
    verificationCode: "",
    openModal: false,
    loading: false,
  });

  // ✅ Validation on button click
  const handleRegisterClick = () => {
    let timeOut;
    try {
      console.log("Schema:", verificationSchema);
      console.log("Code value:", verificationState.verificationCode);

      verificationSchema.parse(verificationState.verificationCode);

      setVerificationState((prev) => ({
        ...prev,
        error: null,
        loading: true,
      }));

      timeOut = setTimeout(() => {
        // Simulate API call
        setVerificationState((prev) => ({
          ...prev,
          loading: false,
        }));
      }, 2000);
    } catch (err) {
      if (err instanceof z.ZodError) {
        console.log(err.errors);
        const firstError = err.errors?.[0];
        const message = firstError?.message || "Invalid code";
        setVerificationState((prev) => ({
          ...prev,
          error: message,
        }));
      }
    }
  };


 function setVerificationCode(e) {
    setVerificationState((prev) => {
        return {
            ...prev,
            verificationCode: e.target.value
        }
    })
 }

 function setModal(){
  setVerificationState((prev) => {
    return {
        ...prev,
        openModal:true
    }
  })
 }
  const ctxValue = {
    verificationState,
    handleRegisterClick,
    setVerificationCode,
    setModal,
  };

  return (
    <VerificationContext.Provider value={ctxValue}>
      {children}
    </VerificationContext.Provider>
  );
}
