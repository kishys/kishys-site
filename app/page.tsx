import Footer from "@/components/footer";
import FadeIn from "@/components/fade-in";
import Template from "@/components/template";
import Background from "@/app/home/components/background";
import Hero from "@/app/home/components/hero";

export default function page() {
  return (
    <>
      <Background />
      <Template>
        <FadeIn>
          <Hero />
          <Footer />
        </FadeIn>
      </Template>
    </>
  );
}
