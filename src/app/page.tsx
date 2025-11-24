"use client";

import { useState } from "react";

import HomeSection from "./section/HomeSection";

// IMPORT SEMUA SECTION YANG SUDAH KAMU BUAT
import AboutusSection from "./section/aboutusSection";
import Resources from "./section/resources";
import ServicesSection from "./section/serviceSection";
import TechnologySection from "./section/tecnologySection";
import ContactSection from "./section/contactSection";

export default function Page() {
  return (
    <main>
      <HomeSection />
      <AboutusSection />
      <ServicesSection />
      <TechnologySection />
      <Resources />
      <ContactSection />
    </main>
  );
}
