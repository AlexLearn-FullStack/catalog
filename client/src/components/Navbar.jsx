import { Link, useResolvedPath } from "react-router-dom";
import { ShoppingBagIcon, ShoppingCartIcon } from "lucide-react"
import ThemeSelector from "./ThemeSelector";
import { useProduct } from "../hooks/useproduct";


export default function Navbar () {
  const { pathname } = useResolvedPath()

  const isHomePage = pathname === '/'

  const { products } = useProduct()

  return (
    <nav
      className="bg-base-100/80 backdrop-blur-lg border-b border-base-content/10 sticky top-0 z-50"
    >
      <section className="max-w-7xl mx-auto">
        <div className="navbar px-4 min-h-16 justify-between">

          <div className="flex-1 lg:flex-none">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-2">
                <ShoppingCartIcon className="size-9 text-primary" />
                <span
                  className="font-semibold font-mono tracking-widest text-2xl bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary"
                >
                  Catalogue
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <ThemeSelector />

            {
              isHomePage
                && (
                  <div className="indicator">
                    <div 
                      className="p-2 rounded-full hover:bg-base-200 transition-colors"
                    >
                      <ShoppingBagIcon className="size-5" />
                      <span className="badge badge-sm badge-primary indicator-item mt-1 rounded-full">
                        { products.length || 0 }
                      </span>
                    </div>
                  </div>
                )
            }
          </div>

        </div>
      </section>
    </nav>
  );
}