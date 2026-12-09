import React from "react";
import HowWeWorkSection from "./containers/HowWeWorkSection";
import LeadershipSection from "./containers/LeadershipSection";
import TeamHeader from "./containers/TeamHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the leadership team behind RSR Aviation Services.",
};

function TeamsPage() {
  return (
    <main className="bg-white">
      <TeamHeader />
      <LeadershipSection />
      <HowWeWorkSection />
    </main>
  );
}

export default TeamsPage;
