import { Suspense } from "react";
import { PaymentFail } from "@/components/PaymentResult";
export const metadata = { title: "Payment fail" };
export default function Page() { return <Suspense><PaymentFail /></Suspense>; }
