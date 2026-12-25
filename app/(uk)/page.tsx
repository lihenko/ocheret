import About from "@/components/About";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Steps from "@/components/Steps";

export default function Home() {
  return (
    <main>
      <Hero lang="uk"/>
      <Services lang="uk"/>
      <Steps lang="uk"/>
      <About lang="uk"/>
      <Faq lang="uk"/>
    </main>
  );
}
