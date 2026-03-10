import { Link, useResolvedPath } from "react-router-dom";
import { BookOpenIcon, LibraryIcon } from "lucide-react";
import ThemeSelector from "./ThemeSelector";
import { useMangaStore } from "../store/useMangaStore";

function Navbar() {
  const { pathname } = useResolvedPath();
  const isHomePage = pathname === "/";

  const { mangas } = useMangaStore();

  return (
    <div className="bg-base-100/80 backdrop-blur-lg border-b border-base-content/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto">
        <div className="navbar px-4 min-h-[4rem] justify-between">
          {/* LOGO */}
          <div className="flex-1 lg:flex-none">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-2 group">
                <BookOpenIcon className="size-9 text-primary group-hover:rotate-12 transition-transform duration-300" />
                <span
                  className="font-black font-mono tracking-[0.2em] text-2xl 
                    bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient"
                >
                  MANGA NEXUS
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
                  <LibraryIcon className="size-5 group-hover:scale-110 transition-transform" />
                  <span className="badge badge-sm badge-primary indicator-item shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                    {mangas.length}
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
