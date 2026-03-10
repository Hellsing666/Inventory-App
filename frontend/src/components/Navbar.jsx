import { Link, useResolvedPath } from "react-router-dom";
import { HexagonIcon, LayersIcon } from "lucide-react";
import ThemeSelector from "./ThemeSelector";
import { useProductStore } from "../store/useProductStore";

function Navbar() {
  const { pathname } = useResolvedPath();
  const isHomePage = pathname === "/";

  const { products } = useProductStore();

  return (
    <div className="bg-base-100/80 backdrop-blur-lg border-b border-base-content/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto">
        <div className="navbar px-4 min-h-[4rem] justify-between">
          {/* LOGO */}
          <div className="flex-1 lg:flex-none">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-2 group">
                <HexagonIcon className="size-9 text-primary group-hover:rotate-90 transition-transform duration-500" />
                <span
                  className="font-black font-mono tracking-[0.2em] text-2xl 
                    bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient"
                >
                  NEXUS
                </span>
              </div>
            </Link>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex items-center gap-4">
            <ThemeSelector />

            {isHomePage && (
              <div className="indicator">
                <div className="p-2 rounded-full hover:bg-base-200 transition-colors group cursor-pointer">
                  <LayersIcon className="size-5 group-hover:scale-110 transition-transform" />
                  <span className="badge badge-sm badge-primary indicator-item shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                    {products.length}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Navbar;
