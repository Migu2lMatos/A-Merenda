import { useLenis } from "./hooks/useLenis";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Awards from "./components/Awards";
import Manifesto from "./components/Manifesto";
import Products from "./components/Products";
import Gallery from "./components/Gallery";
import Story from "./components/Story";
import Press from "./components/Press";
import Reviews from "./components/Reviews";
import OrderCta from "./components/OrderCta";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useLenis();

  return (
    <div className="min-h-screen w-full bg-paper">
      <ScrollProgress />
      <Nav />
      <Hero />
      <Welcome />
      <Awards />
      <Manifesto />
      <Products />
      <Gallery />
      <Story />
      <Press />
      <Reviews />
      <OrderCta />
      <Contact />
      <Footer />
    </div>
  );
}
