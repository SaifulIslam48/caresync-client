import { Suspense } from "react";
import { PaymentCancel } from "@/components/PaymentResult";
export const metadata = { title: "Payment cancel" };
export default function Page() { return <Suspense><PaymentCancel /></Suspense>; }
