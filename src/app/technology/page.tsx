import type { Metadata } from "next";
import { unwrapCollection } from "@/lib/api-response";
import {
  TechnologyCTA,
  TechnologyGrid,
  TechnologyHero,
  getTechnologies,
} from "@/modules/technology";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Explore clean energy technologies evaluated and deployed by Sarvesh Energy across solar PV, inverters, tracking, SCADA, and energy storage.",
};

export default async function TechnologyPage() {
  const result = await getTechnologies();
  const { items, isError, errorMessage } = unwrapCollection(result);

  return (
    <>
      <TechnologyHero />
      <TechnologyGrid
        items={items}
        isError={isError}
        errorMessage={errorMessage}
      />
      <TechnologyCTA />
    </>
  );
}
