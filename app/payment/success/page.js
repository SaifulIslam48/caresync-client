import { Suspense } from "react";
import { PaymentSuccess } from "@/components/PaymentResult";
export const metadata = { title: "Payment success" };
export default function Page() { return <Suspense><PaymentSuccess /></Suspense>; }
