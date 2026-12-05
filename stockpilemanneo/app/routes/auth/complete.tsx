import CompleteAuth from "~/auth/complete_auth";
import type { Route } from "./+types/complete";

export function meta({}: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: '確認メールを送信しました。' },
    { name: 'descriptions', content: '確認メールを送信しました。' },
  ];
}

export default function CompletePage() {
  return <CompleteAuth />;
}