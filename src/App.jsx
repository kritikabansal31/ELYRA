// App — the route map. Each original .html page becomes one route.
//
//   ORIGINAL FILE        →  ROUTE          →  ACTUAL CONTENT
//   index.html           →  /               →  homepage
//   womenswear.html      →  /womenswear     →  womenswear
//   womenwear.html       →  /menswear       →  menswear (data-driven)
//   shop.html + shoes.html → /shoes        →  shoes (both versions merged)
//   cart.html            →  /bags           →  bags (data-driven)
//   sunglasses.html      →  /sunglasses     →  sunglasses
//   watches.html         →  /watches        →  watches
//   login.html + kidswear.html → /kidswear  →  kidswear (merged)
//   menswear.html        →  /makeup         →  makeup (data-driven)
//   makeup.html          →  /login          →  sign in / create account
//   contact.html         →  /cart           →  cart & checkout
//   bags.html            →  /about          →  about us
//   about.html           →  /about-form     →  required-fields form
//   splash.html          →  /splash         →  splash screen
//   (no original)        →  /contact        →  contact page (new)
//   jewellery.html       →  /jewellery      →  jewellery
//   accessories.html     →  /accessories    →  accessories
//   heels.html           →  /heels         →  heels

import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { CartProvider } from './context/CartContext';
import { UserProvider } from './context/UserContext';
import { WishlistProvider } from './context/WishlistContext';
import Home from './pages/Home.jsx';
import Category from './pages/Category.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import About from './pages/About.jsx';
import AboutForm from './pages/AboutForm.jsx';
import Contact from './pages/Contact.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import Splash from './pages/Splash.jsx';
import NotFound from './pages/NotFound.jsx';
import Policy from './pages/Policy.jsx';

const CATEGORY_ROUTES = [
  'womenswear', 'menswear', 'kidswear', 'shoes', 'bags', 'sunglasses',
  'watches', 'makeup', 'jewellery', 'accessories', 'heels',
];

export default function App() {
  return (
    <UserProvider>
      <CartProvider>
        <WishlistProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              {CATEGORY_ROUTES.map((key) => (
                <Route key={key} path={'/' + key} element={<Category routeKey={key} />} />
              ))}
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-confirmation" element={<OrderConfirmation />} />
              <Route path="/login" element={<Login />} />
              <Route path="/about" element={<About />} />
              <Route path="/about-form" element={<AboutForm />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/splash" element={<Splash />} />
              <Route path="/privacy" element={<Policy type="privacy" />} />
              <Route path="/terms" element={<Policy type="terms" />} />
              <Route path="/cookies" element={<Policy type="cookies" />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </WishlistProvider>
      </CartProvider>
    </UserProvider>
  );
}
