import { Typography } from "@mui/material"

export default function Logo() {
    return    <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              textAlign: "center",
              fontWeight: "bold",
              fontSize: { xs: "1.1rem", sm: "1.4rem", md: "1.6rem" },
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            MyBank Logo
          </Typography>
}