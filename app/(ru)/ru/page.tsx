import Image from "next/image";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Steps from "@/components/Steps";
import About from "@/components/About";
import Faq from "@/components/Faq";

export default function Home() {
  return (
    <main>
      <Hero lang="ru"/>
      <Services lang="ru"/>
      <Steps lang="ru"/>
      <About lang="ru"/>
      <Faq lang="ru"/>
    </main>
  );
}
