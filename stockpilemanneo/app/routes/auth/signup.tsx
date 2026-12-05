import SignUp from "~/auth/signup";
import type { Route } from "./+types/signup";
import { supabase } from "~/utils/supabase.client";
import { redirect } from "react-router";

export function meta({}: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: 'サインアップ' },
    { name: 'description', content: 'アカウントを作成します' },
  ];
}

export async function clientAction({
  request
}: Route.ClientActionArgs) {
  const formData = await request.formData();
  const displayName = formData.get('display_name');
  const email = formData.get('email');
  const pass = formData.get('password');
  if (
    typeof displayName === 'string' &&
    typeof email === 'string' &&
    typeof pass === 'string'
  ) {
    const { error } = await supabase.auth.signUp({
      email,
      password: pass,
      options: {
        data: {
          display_name: displayName,
        }
      }
    });
    if (!error)
      throw redirect('/auth/complete');
  }
}

export default function SignUpPage() {
  return <SignUp />;
}