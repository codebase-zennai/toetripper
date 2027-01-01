import { redirect } from "next/navigation";

export default async function HikeSlugRedirect() {
  redirect("/destinations");
}
