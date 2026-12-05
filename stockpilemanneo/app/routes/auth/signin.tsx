import SignIn from "~/auth/signin";
import type { Route } from "./+types/signin";
import { data, redirect } from "react-router";
import { supabase } from "~/utils/supabase.client";

export function meta({}: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'サインイン' },
    { name: 'description', content: 'StockpileMan neoにサインインします。' },
  ];
}

export async function clientAction({
  request
}: Route.ClientActionArgs) {
  const formData = await request.formData();

  const email = formData.get('email');
  const pass = formData.get('pass');

  if (typeof email === 'string' && typeof pass === 'string') {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: pass,
    });
    if (error)
      return data({ error });
    throw redirect('/');
  }

  return data(null);
}

export default function SignInPage({
  actionData
}: Route.ComponentProps) {
  return <SignIn error={actionData?.error.message} />;
}