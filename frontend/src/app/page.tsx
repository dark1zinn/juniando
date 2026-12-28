import { redirect } from "next/navigation";

// The feed is not built yet, so the home page points to the about page.
export default function Home() {
  redirect("/about");
}
