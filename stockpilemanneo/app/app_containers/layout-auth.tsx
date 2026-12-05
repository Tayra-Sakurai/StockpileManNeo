import Box from "@mui/material/Box";
import { Outlet } from "react-router";

export default function LayoutAuth() {
  return (
    <Box
      component="main"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100svh',
      }}
    >
      <Outlet />
    </Box>
  )
}