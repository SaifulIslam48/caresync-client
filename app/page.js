import Hero from "@/components/home/Hero";
import { CtaBand, DepartmentGrid, FeaturedDoctors, HowItWorksBand, SectionTitle, TrustSection } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="container-x mt-20">
        <SectionTitle title="Browse by specialty" text="Pick a department to see verified doctors." href="/departments" link="All departments" />
        <DepartmentGrid />
      </section>
      <section className="container-x mt-24">
        <SectionTitle title="Top-rated verified specialists" text="Reviewed by patients and approved by our admin team." href="/doctors" link="View all" />
        <FeaturedDoctors />
      </section>
      <HowItWorksBand />
      <TrustSection />
      <CtaBand />
    </>
  );
}
