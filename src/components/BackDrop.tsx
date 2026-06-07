import type { ReactNode } from "react";
import { Box } from "@mui/material";

interface BackDropType {
    closeBackDrop: (close : boolean) => void;
    children: ReactNode;
    open: Boolean;
}

export default function BackDrop({closeBackDrop,children, open} : BackDropType) {
     return       <Box
          onClick={() => closeBackDrop(false)}
          sx={{
            display: open ? "block" : "none",
            position: "fixed",
            overflowY: "auto",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            bgcolor: "rgba(0,0,0,0.6)",
            zIndex: 2000,
         transform: open ? "translateX(0)" : "translateX(-120%)",
          transition: "transform 0.35s ease-out",
          }}
        >
      {children}
    </Box>
}