"use client";

import { useState } from "react";
import { ChipButton } from "@/components/ui/Chip";

const OPTIONS = ["Website", "Shopify", "Dashboards", "Integrations", "SOPs", "Not sure"];

export function StyleguideChips() {
  const [picked, setPicked] = useState<string[]>(["Shopify"]);
  return (
    <div role="group" aria-label="Project type (example)" className="mt-4 flex flex-wrap gap-2">
      {OPTIONS.map((o) => (
        <ChipButton
          key={o}
          pressed={picked.includes(o)}
          onClick={() => setPicked((p) => (p.includes(o) ? p.filter((x) => x !== o) : [...p, o]))}
        >
          {o}
        </ChipButton>
      ))}
    </div>
  );
}
