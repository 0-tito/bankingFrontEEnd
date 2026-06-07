"use client";
import {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";

// Icons
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import SendIcon from "@mui/icons-material/Send";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SettingsIcon from "@mui/icons-material/Settings";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import DescriptionIcon from "@mui/icons-material/Description";
import PaymentsIcon from "@mui/icons-material/Payments";

interface MenuItemType {
  id: number;
  text: string;
  iconIsActive: boolean;
  icon?: React.ElementType;
  requiresAuth : boolean;
}

const menuItems: MenuItemType[] = [
  { id: 1, text: "My Account", iconIsActive: true, icon: AddCircleOutlineIcon, requiresAuth: true },
  { id: 2, text: "Transfer Money", iconIsActive: true, icon: SendIcon, requiresAuth: true },
  { id: 3, text: "View Statements", iconIsActive: true, icon: ReceiptLongIcon, requiresAuth: true },
  { id: 4, text: "Pay Bills", iconIsActive: false, icon: PaymentsIcon, requiresAuth: true },
 { id: 5, text: "Apply Online", iconIsActive: false, icon: DescriptionIcon, requiresAuth: false },
  { id: 6, text: "Contact Us", iconIsActive: true, icon: ContactMailIcon, requiresAuth: false },
  { id: 7, text: "Settings", iconIsActive: true, icon: SettingsIcon, requiresAuth: false },
];





interface menuContextType {
   menuItems: MenuItemType[];
   handleAddClick: (rowNumber : number) => void;
}

export const MenuContext = createContext<menuContextType>({
 menuItems: [],
handleAddClick:() => {},
})

export default function MenuContextProvider({children} : {children : ReactNode}) {
    const handleAddClick = (rowNumber: number) => {
    console.log(`Add button clicked for row ${rowNumber}`);
    // Add your click handler logic here
  };

console.log(menuItems)
  const ctxtValue:menuContextType = {
  menuItems,
  handleAddClick
  }

return  <MenuContext.Provider value={ctxtValue}>
{children}
</MenuContext.Provider>
}

 