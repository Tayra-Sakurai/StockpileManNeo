import Logout from "~/auth/logout";
import type { Route } from "./+types/logout";
import { supabase } from "~/utils/supabase.client";
import { redirect } from "react-router";

export function meta({}: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'ログアウト' },
  ];
}

export async function clientLoader() {
  const { error } = await supabase.auth.signOut();
  if (error)
    console.error(error.message);
  throw redirect('/auth/signin');
}

export default function LogoutPage() {
  return <Logout />;
}