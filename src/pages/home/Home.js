import TopSellingSection from "./homeSections/topSellingSection/topSellingSection";
import Footer from "./homeSections/footer/footer";
import NewArrivalsSection from "./homeSections/newArrivalsSection/newArrivalsSection";
import HeroSection from "./homeSections/heroSection/heroSection";
import ViewByTypeSection from "./homeSections/viewByType/ViewByType";
import { Helmet } from "react-helmet";


export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>SHOP.CO | Home - Discover New Arrivals & Top Selling Products</title>
        <meta
          name="description"
          content="Welcome to SHOP.CO! Discover our latest arrivals, top selling products, and explore categories with advanced filtering for the best shopping experience."
        />
      </Helmet>

      <HeroSection />
      <NewArrivalsSection />
      <TopSellingSection />
      <ViewByTypeSection />
      <Footer />
    </>
  )
}