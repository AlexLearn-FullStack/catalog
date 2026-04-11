import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";


export default function App () {
  const { theme } = useTheme()

  return (
    <section
      className="min-h-screen bg-base-200 transition-colors duration-300"
      data-theme={theme}
    >
      <Navbar />

      <Routes>
        <Route path="/" element={ <Home /> } />
        <Route path="/product/:id" element={ <ProductPage /> } />
      </Routes>

      <Toaster />
    </section>
  );
}