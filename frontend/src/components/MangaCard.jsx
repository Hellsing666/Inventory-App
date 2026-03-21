import { Link } from "react-router-dom";
import { EditIcon, Trash2Icon, BookOpenIcon, UserIcon } from "lucide-react";
import { useMangaStore } from "../store/useMangaStore";

const MangaCard = ({ manga }) => {
  const { deleteManga, updateMangaQuantity } = useMangaStore();
  return (
    <div className="card bg-base-100/80 backdrop-blur-md shadow-lg hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] hover:shadow-primary/30 border border-base-content/10 hover:-translate-y-2 transition-all duration-300 group overflow-hidden">
      <figure className="relative pt-[56.25%] overflow-hidden">
        <img
          src={manga.image}
          alt={manga.title}
          className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title text-lg font-bold tracking-tight line-clamp-1">{manga.title}</h2>
        
        <div className="flex flex-col gap-1 my-2 text-sm text-base-content/70">
          <div className="flex items-center gap-2">
            <UserIcon className="size-4" />
            <span className="truncate">{manga.author}</span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-2">
              <BookOpenIcon className="size-4" />
              <span>Vol. {manga.volume || 'N/A'}</span>
            </div>
            <div className="badge badge-outline badge-sm">{manga.condition}</div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <p className="text-2xl font-mono text-primary flex items-center gap-1">
            <span className="text-sm opacity-50 font-sans">₹</span>
            {Number(manga.price).toFixed(2)}
          </p>
          
          <div className="flex items-center gap-3 bg-base-200/50 rounded-lg p-1">
            <button 
              className="btn btn-xs btn-circle btn-ghost text-base-content/70 hover:text-primary hover:bg-primary/10" 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                updateMangaQuantity(manga.id, Math.max(0, Number(manga.quantity ?? 1) - 1));
              }}
              disabled={Number(manga.quantity ?? 1) <= 0}
            >
              -
            </button>
            <span className="text-sm font-semibold min-w-[2ch] text-center">
              {Number(manga.quantity ?? 1)}
            </span>
            <button 
              className="btn btn-xs btn-circle btn-ghost text-base-content/70 hover:text-primary hover:bg-primary/10" 
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                updateMangaQuantity(manga.id, Number(manga.quantity ?? 1) + 1);
              }}
            >
              +
            </button>
          </div>
        </div>
        <div className="card-actions justify-end mt-4 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/manga/${manga.id}`}
            className="btn btn-outline btn-sm btn-info"
          >
            <EditIcon className="size-4" />
          </Link>
          <button
            className="btn btn-outline btn-sm btn-error"
            onClick={() => {
              deleteManga(manga.id);
            }}
          >
            <Trash2Icon className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
export default MangaCard;
