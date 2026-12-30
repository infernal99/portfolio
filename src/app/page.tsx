import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { Path } from "@/components/sections/path";
import { Stack } from "@/components/sections/stack";
import { Contact } from "@/components/sections/contact";
import { JsonLd } from "@/components/json-ld";

export default function Page() {
  return (
    <>
      <JsonLd />
      <Hero />
      <Work />
      <Path />
      <Stack />
      <Contact />
    </>
  );
}
