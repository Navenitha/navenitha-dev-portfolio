import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { About } from "@/components/sections/About";
import { Toolkit } from "@/components/sections/Toolkit";
import { Projects } from "@/components/sections/Projects";
import { EngineeringInAction } from "@/components/sections/EngineeringInAction";
import { Playground } from "@/components/sections/Playground";
import { Journey } from "@/components/sections/Journey";
import { Learning } from "@/components/sections/Learning";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Impact />
      <About />
      <Journey />
      <Projects />
      <EngineeringInAction />
      <Playground />
      <Toolkit />
      <Learning />
      <Contact />
    </>
  );
}
