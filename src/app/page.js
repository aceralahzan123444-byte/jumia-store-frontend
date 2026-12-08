import HomeSlider from "../components/Home/HomeSlider";
import PromoBannersGrid from "../components/Home/PromoBannersGrid";
import Products from "../components/products/Products";
export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <HomeSlider />
      <PromoBannersGrid />
      <Products />
    </main>
  );
}
