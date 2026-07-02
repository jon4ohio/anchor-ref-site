import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { WhatIsAnchor } from "@/components/sections/what-is-anchor";
import { WhyAnchor } from "@/components/sections/why-anchor";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Principles } from "@/components/sections/principles";
import { CurrentRelease } from "@/components/sections/current-release";
import { ValidationStatus } from "@/components/sections/validation-status";
import { EvidenceWindow } from "@/components/sections/evidence-window";
import { CurrentQuestions } from "@/components/sections/current-questions";
import { CompanionCapabilities } from "@/components/sections/companion-capabilities";
import { Resources } from "@/components/sections/resources";
import { CallForValidation } from "@/components/sections/call-for-validation";

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIsAnchor />
      <WhyAnchor />
      <HowItWorks />
      <Principles />
      <CurrentRelease />
      <ValidationStatus />
      <EvidenceWindow />
      <CurrentQuestions />
      <CompanionCapabilities />
      <Resources />
      <CallForValidation />
      <SiteFooter />
    </>
  );
}
