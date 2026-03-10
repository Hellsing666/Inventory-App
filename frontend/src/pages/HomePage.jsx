import { useEffect } from "react";
import { useMangaStore } from "../store/useMangaStore";
import MangaCard from "../components/MangaCard";
import AddMangaModal from "../components/AddMangaModal";
import { PlusCircleIcon, RefreshCwIcon, LibraryIcon } from "lucide-react";

const HomePage = () => {
  const { mangas, loading, error, fetchMangas } = useMangaStore();
  useEffect(() => {
    fetchMangas();
  }, [fetchMangas]);
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <button
          className="btn btn-primary shadow-lg hover:shadow-primary/50 transition-shadow duration-300"
          onClick={() =>
            document.getElementById("add_manga_modal").showModal()
          }
        >
          <PlusCircleIcon className="h-5 w-5 mr-2" />
          Add Manga
        </button>
        <button className="btn btn-ghost btn-circle" onClick={fetchMangas}>
          <RefreshCwIcon className="size-5" />
        </button>
      </div>

      <AddMangaModal />

      {error && <div className="alert alert-error mb-4">{error}</div>}

      {mangas.length === 0 && !loading && (
        <div className="flex flex-col justify-center items-center h-96 space-y-4 animate-fade-in">
          <div className="bg-base-200/50 backdrop-blur-md rounded-full p-6 shadow-[0_0_30px_rgba(0,0,0,0.1)] border border-base-content/10">
            <LibraryIcon className="size-12 text-primary opacity-80" />
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-semibold ">No Manga Found</h3>
            <p className="text-gray-500 max-w-sm">
              Build your resale library by adding your first manga.
            </p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="loading loading-spinner loading-lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mangas.map((manga) => (
            <MangaCard key={manga.id} manga={manga} />
          ))}
        </div>
      )}
    </main>
  );
};
export default HomePage;
