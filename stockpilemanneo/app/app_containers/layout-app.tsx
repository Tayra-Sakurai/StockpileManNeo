import { data, Outlet, redirect } from "react-router";
import Header from "./header";
import AppFooter from "./footer";
import Box from "@mui/material/Box";
import type { Route } from "./+types/layout-app";
import { supabase } from "~/utils/supabase.client";

export async function clientLoader() {
  const { data: { session }, error } = await supabase.auth.getSession();

  if (error)
    throw redirect('/auth/signin');
  if (!session?.user)
    throw redirect('/auth/signin');
  else
    return data(session.user);
}

export default function LayoutApp({
  loaderData
}: Route.ComponentProps) {
  return (
    <Box
      component="main"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100svh',
      }}
    >
      <Header user={loaderData} />
      <Box
        sx={{
          flexGrow: 1,
        }}
      >
        <Outlet />
      </Box>
      <AppFooter />
    </Box>
  );
}