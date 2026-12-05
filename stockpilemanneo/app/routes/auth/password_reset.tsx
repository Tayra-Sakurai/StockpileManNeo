import ResetPassword from "~/auth/reset_password";
import type { Route } from "./+types/password_reset";
import { supabase } from "~/utils/supabase.client";
import { redirect } from "react-router";

export function meta({}: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'パスワードを再設定' },
    { name: 'description', content: 'パスワードを再設定' },
  ];
}

export async function clientAction({
  request
}: Route.ClientActionArgs) {
  const formData = await request.formData();
  const password = formData.get('password');

  if (typeof password === 'string') {
    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error)
      console.error(error.message);
  }
  throw redirect('/auth/signin');
}

export default function PasswordResetPage() {
  return <ResetPassword />;
}