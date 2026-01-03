import { Routes, Route } from "react-router-dom";
import About from "../pages/About";
import Products from "../pages/Products";
import Contact from "../pages/Contact";
import Home from "../pages/Home";
import MainLayout from "../layout/MainLayout";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Home Route */}
        <Route index element={<Home />} />

        {/* Other Pages */}
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
