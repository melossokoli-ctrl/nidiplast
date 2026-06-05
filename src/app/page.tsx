import Hero from "@/components/sections/Hero";
import FeaturesBar from "@/components/sections/FeaturesBar";
import About from "@/components/sections/About";
import Products from "@/components/sections/Products";
import InsectScreens from "@/components/sections/InsectScreens";
import Delivery from "@/components/sections/Delivery";
import EntranceDoors from "@/components/sections/EntranceDoors";
import WhyChoose from "@/components/sections/WhyChoose";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturesBar />
      <About />
      <Products />
      <InsectScreens />
      <Delivery />
      <EntranceDoors />
      <WhyChoose />
      <Gallery />
      <Contact />
    </>
  );
}
