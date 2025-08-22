import {
  NavBar,
  Hero,
  Clients,
  Design,
  Meet,
  Marketing,
  Footer,
  Helping,
} from "@sections";

function Home() {
  return (
    <div className="bg-background-n font-inter">
      <NavBar />
      <Hero />
      <Clients />
      <Helping />
      <Design />
      <Meet />
      <Marketing />
      <Footer />
    </div>
  );
}

export default Home;
