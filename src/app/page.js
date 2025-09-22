import Slider from "./components/Carousel";
import Navbar from "./components/Navbar";
import Classics from "./components/sections/classics";
import Explore from "./components/sections/explore";
import CategoryMenu from "./components/utility-menu/category-menu";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Slider />
      <Explore/>
      <Classics/>
      <CategoryMenu/>
    </div>
  );
}
