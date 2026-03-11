import "./App.css";
import Banner from "./Banner";
import Cta from "./Cta";
import Faq from "./Faq";
import Footer from "./Footer";
import Hero from "./hero";
import Section from "./section";
import SectionOne from "./SectionOne";
import Split from "./Split";
import Testimonials from "./Testimonials";

const Features = [
  {
    image: "/images/quality-ingredients-desktop.webp",
    title: "Fresh, quality ingredients",
    description: "Fresh produce and premium proteins, pre-portioned and delivered weekly.",
  },
  {
    image: "/images/family-friendly-food-desktop.webp",
    title: "Family-friendly food",
    description: "Recipes everyone at the table can enjoy, including picky eaters.",
  },
  {
    image: "/images/recipe-variety-desktop.webp",
    title: "Recipe variety",
    description: "New dishes each week across global cuisines, comfort meals, and quick wins.",
  },
  {
    image: "/images/big-taste-desktop.webp",
    title: "Big on taste",
    description: "Chef-developed recipes with easy instructions and restaurant-style results.",
  },
];

function App() {
  return (
    <main className="app">
    <Hero/>
    <Section features={Features} />
    <Split/>
    <SectionOne/>
    <Banner/>
    <Testimonials/>
    <Faq/>
    <Cta/>
    <Footer/>
    </main>
  );
}

export default App;
