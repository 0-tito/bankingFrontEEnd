"use client";
import {
  createContext,
  useState,
  useContext,
  useEffect,
} from "react";


interface AppBarContextType {
    auth: boolean;
    setAuth:React.Dispatch<React.SetStateAction<boolean>>;
    handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    openMenu: boolean;
    setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
}


export const AppBarContext = createContext<AppBarContextType>({
   auth: true,
   setAuth: () => {},
   handleChange: () => {},
   openMenu: false,
   setOpenMenu: () => {},
})

export default function AppBarContextProvider({children}) {
  const [auth, setAuth] = useState(true);
  const [openMenu, setOpenMenu] = useState(false)

  const handleChange = (event) => {
    setAuth(event.target.checked);
  };

const ctxtValue : AppBarContextType = {
  auth,
  handleChange,
  setAuth,
  openMenu,
  setOpenMenu
  }

return  <AppBarContext.Provider value={ctxtValue}>
{children}
</AppBarContext.Provider>
} 
