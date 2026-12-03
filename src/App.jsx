



import ShopHeader from "./components/layout/ShopHeader";
import HomeSection from "./components/home/HomeSection";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import Footer from "./components/layout/Footer";
import OrderInfo from "./components/order/OrderInfo";
import CartSummary from "./components/order/CartSummary";
import BakeryMenu from "./components/BakeryMenu";
import EventLab from "./practice/EventLab";

import WaterTracker from "./practice/WaterTracker";


import FAQ from "./practice/FAQ";

import StarRating from "./practice/StarRating";

;
// import Broken from "./Broken";
function App() {
  return (
    <div>
      <ShopHeader />
      <HomeSection />
      <ProductSection />
      <BakeryMenu/>
      <ReviewSection />
      <OrderInfo />
      <CartSummary />
      <EventLab />
      <WaterTracker />
           <FAQ />
        <StarRating />
      <Footer />
      {/* <Broken /> */}
    </div>
  );
}

export default App;











