import ForgotPassword from "~/auth/forgot_password";
import type { Route } from "./+types/forgot_password";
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
  const email = formData.get('email');

  if (typeof email === 'string') {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${location.origin}/auth/reset_password`,
    });
    if (!error)
      throw redirect('/auth/complete');
  }
}

export default function ForgotPasswordPage() {
  return <ForgotPassword />;
}