"use client";

import { useCallback, useState } from "react";
import { BookingLocationSection } from "@/components/BookingLocationSection";
import { DoctorStoryTimeline } from "@/components/DoctorStoryTimeline";
import { FaqSection } from "@/components/FaqSection";
import { HeroSection } from "@/components/HeroSection";
import { HumanitarianSection } from "@/components/HumanitarianSection";
import { ImpactCounters } from "@/components/ImpactCounters";
import { PatientStoriesSection } from "@/components/PatientStoriesSection";
import { SymptomSelector } from "@/components/SymptomSelector";

export function HomeClient() {
  const [selectedTreatment, setSelectedTreatment] = useState<
    string | undefined
  >(undefined);

  const handleSelectTreatment = useCallback((treatmentName: string) => {
    setSelectedTreatment(treatmentName);
  }, []);

  return (
    <>
      <HeroSection />
      <SymptomSelector onSelectTreatment={handleSelectTreatment} />
      <DoctorStoryTimeline />
      <ImpactCounters />
      <HumanitarianSection />
      <PatientStoriesSection />
      <BookingLocationSection selectedTreatment={selectedTreatment} />
      <FaqSection />
    </>
  );
}
