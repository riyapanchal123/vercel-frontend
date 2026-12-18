
import "./App.css";

// Import Components
import Header from "./components/Header/Header.jsx";
import HeroBanner from "./components/HeroBanner/HeroBanner.jsx";
import Collections from "./components/Collections/Collections.jsx";
import ShopByCategory from "./components/ShopByCategory/ShopByCategory.jsx";
import Menswear from "./components/Menswear/Menswear.jsx";
import KidsCollection from "./components/KidsCollection/KidsCollection.jsx";
import Services from "./components/Services/Services.jsx";
import PromoBanner from "./components/PromoBanner/PromoBanner.jsx";
import BrandLogos from "./components/BrandLogos/BrandLogos.jsx";
import Newsletter from "./components/Newsletter/Newsletter.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {
  return (
    <>
      {/* 01 Header */}
      <Header />

      <main>
        {/* 02 Hero Banner */}
        <HeroBanner />

        {/* 03 Collections */}
        <Collections />

        {/* 04 Shop By Category */}
        <ShopByCategory />

        {/* 05 Menswear */}
        <Menswear />

        {/* 06 Kids Collection */}
        <KidsCollection />

        {/* 07 Services */}
        <Services />

        {/* 08 Promotional Banner */}
        <PromoBanner />

        {/* 09 Brand Logos */}
        <BrandLogos />

        {/* 10 Newsletter */}
        <Newsletter />
      </main>

      {/* 11 Footer */}
      <Footer />
    </>
  );
}

export default App;
