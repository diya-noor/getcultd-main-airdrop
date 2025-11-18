import { Suspense } from "react";

export const metadata = {
  title: "Verify Account",
  description: "Verify your account to access all features",
};

export default function VerifyAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense>{children}</Suspense>;
}
