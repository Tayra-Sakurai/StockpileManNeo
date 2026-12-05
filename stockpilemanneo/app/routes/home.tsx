import Dashboard from "~/dashboard/dashboard";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Welcome to StockpileMan neo." },
    { name: "description", content: "The top page of StockpileMan neo." },
  ];
}

export default function Home() {
  return <Dashboard />;
}
