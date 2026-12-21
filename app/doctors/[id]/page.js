import DoctorDetail from "./DoctorDetail";
export const metadata = { title: "Specialist profile" };
export default async function Page({ params }) { const { id } = await params; return <DoctorDetail id={id} />; }
