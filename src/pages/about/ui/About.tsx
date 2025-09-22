import { Hero } from "@/shared/ui/Hero";
import { AboutSeedra } from "@/widgets/aboutSeedra";
import { memo } from "react";

export const About = memo(() => {
  return (
    <div className="About">
      <Hero />
      <AboutSeedra />
    </div>
  );
});
