import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Travel Desk Management",
  description:
    "Dedicated corporate travel solutions, policy compliance, itemized GST invoicing, VIP concierge, and priority booking desks for enterprises.",
};

export default function CorporateTravelLayout({ children }: { children: React.ReactNode }) {
  return children;
}

