import React from "react";
import ContactHeader from "./components/ContactHeader";
import LocationDetails from "./components/LocationDetails";
import ContactForm from "./components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with RSR Aviation Services for quotes, product enquiries and AOG support.",
};

export default function ContactPage() {
  return (
    <main className="bg-white">
      <ContactHeader />
      <ContactForm />
      <LocationDetails />
    </main>
  );
}
