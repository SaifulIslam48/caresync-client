import { Suspense } from "react";
import DoctorsClient from "./DoctorsClient";
export const metadata = { title: "Find Specialists" };
export default function Page() { return <Suspense fallback={<div className="container-x py-16"><div className="skeleton h-64" /></div>}><DoctorsClient /></Suspense>; }
