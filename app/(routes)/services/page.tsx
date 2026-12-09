import React from "react";
import ServicesHeader from "./containers/ServicesHeader";
import ServicesSection from "./containers/ServiceProcess";
import IndustriesSection from "./containers/IndustriesSection";
import FinalServiceCTA from "./containers/FinalServiceCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sourcing, quality assurance and logistics services for aerospace consumables from RSR Aviation Services.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHeader />
      <ServicesSection />
      <IndustriesSection />
      <FinalServiceCTA />
    </main>
  );
}
