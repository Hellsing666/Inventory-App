import {
  IndianRupeeIcon,
  ImageIcon,
  PlusCircleIcon,
  BookOpenIcon,
  UserIcon,
  HashIcon,
  RefreshCcwIcon,
  LayersIcon
} from "lucide-react";
import { useMangaStore } from "../store/useMangaStore";

function AddMangaModal() {
  const { addManga, formData, setFormData, loading } = useMangaStore();

  return (
    <dialog id="add_manga_modal" className="modal modal-bottom sm:modal-middle">
      <div className="modal-box bg-base-100/90 backdrop-blur-xl border border-base-content/10 shadow-2xl">
        {/* CLOSE BUTTON */}
        <form method="dialog">
          <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
            X
          </button>
        </form>

        {/* MODAL HEADER */}
        <h3 className="font-bold text-2xl mb-8 tracking-tight">Add New Manga Listing</h3>

        <form onSubmit={addManga} className="space-y-6">
          <div className="grid gap-6">
            {/* MANGA TITLE INPUT */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Manga Title
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                  <BookOpenIcon className="size-5" />
                </div>
                <input
                  type="text"
                  placeholder="Enter manga title"
                  className="input input-bordered w-full pl-10 py-3 focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>
            </div>
            {/* AUTHOR INPUT */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Author
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                  <UserIcon className="size-5" />
                </div>
                <input
                  type="text"
                  placeholder="Enter author name"
                  className="input input-bordered w-full pl-10 py-3 focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                  value={formData.author}
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="flex gap-4">
              {/* VOLUME INPUT */}
              <div className="form-control flex-1">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Volume
                  </span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                    <HashIcon className="size-5" />
                  </div>
                  <input
                    type="number"
                    min="1"
                    placeholder="Vol #"
                    className="input input-bordered w-full pl-10 py-3 focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                    value={formData.volume}
                    onChange={(e) =>
                      setFormData({ ...formData, volume: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* CONDITION SELECT */}
              <div className="form-control flex-1">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Condition
                  </span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50 z-10">
                    <RefreshCcwIcon className="size-5" />
                  </div>
                  <select
                    className="select select-bordered w-full pl-10 focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200 opacity-100 appearance-none bg-base-100"
                    value={formData.condition}
                    onChange={(e) =>
                      setFormData({ ...formData, condition: e.target.value })
                    }
                  >
                    <option value="Mint">Mint</option>
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Poor">Poor</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              {/* PRODUCT PRICE INPUT */}
              <div className="form-control flex-1">
                <label className="label">
                  <span className="label-text text-base font-medium">Price</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                    <IndianRupeeIcon className="size-5" />
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    className="input input-bordered w-full pl-10 py-3 focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* QUANTITY INPUT */}
              <div className="form-control flex-1">
                <label className="label">
                  <span className="label-text text-base font-medium">Quantity</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                    <LayersIcon className="size-5" />
                  </div>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    placeholder="1"
                    className="input input-bordered w-full pl-10 py-3 focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData({ ...formData, quantity: parseInt(e.target.value) || '' })
                    }
                  />
                </div>
              </div>
            </div>

            {/* PRODUCT IMAGE */}
            <div className="form-control">
              <label className="label">
                <span className="label-text text-base font-medium">
                  Image URL
                </span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-base-content/50">
                  <ImageIcon className="size-5" />
                </div>
                <input
                  type="text"
                  placeholder="https://example.com/image.jpg"
                  className="input input-bordered w-full pl-10 py-3 focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* MODAL ACTIONS */}
          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-ghost">Cancel</button>
            </form>
            <button
              type="submit"
              className="btn btn-primary min-w-[120px]"
              disabled={
                !formData.title || !formData.author || !formData.condition || !formData.price || !formData.image || !formData.quantity || loading
              }
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <>
                  <PlusCircleIcon className="size-5 mr-2" />
                  List Manga
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* BACKDROP */}
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}
export default AddMangaModal;
