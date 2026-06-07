"use client";
import React, {
  createContext,
  useState,
  useEffect,
   ReactNode
} from "react";


interface ReuseableModalType {
 openModal : boolean;
 handleOpenModal: (open: boolean) => void;
 handleCloseModal : (close: boolean) => void;
}


export const ReuseableModalContext = createContext({
 openModal: false,
  handleCloseModal: () => {},
  handleOpenModal: () => {},
})


export default function ReuseableModalProvider({children}: {children : ReactNode}) {
  const [openModal, setOpenModal] = useState(false)

    //Modal controls
  const handleCloseModal = () => setOpenModal(false);
   useEffect(() => {
    console.log(openModal)
   })

  const handleOpenModal = () => {
   setOpenModal(true)
  }  

const ctxtValue : ReuseableModalType = {
     openModal,
    handleCloseModal,
    handleOpenModal,
  }

return  <ReuseableModalContext.Provider value={ctxtValue}>
{children}
</ReuseableModalContext.Provider> 
} 
