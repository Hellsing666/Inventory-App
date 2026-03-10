import { useNavigate, useParams } from "react-router-dom";
import { useMangaStore } from "../store/useMangaStore";
import { useEffect } from "react";
import { ArrowLeftIcon, SaveIcon, Trash2Icon } from "lucide-react";

function MangaPage() {
  const {
    currentManga,
    formData,
    setFormData,
    loading,
    error,
    fetchManga,
    updateManga,
    deleteManga,
  } = useMangaStore();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchManga(id);
  }, [fetchManga, id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this manga listing?")) {
      await deleteManga(id);
      navigate("/");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <button onClick={() => navigate("/")} className="btn btn-ghost mb-8 hover:-translate-x-1 transition-transform">
        <ArrowLeftIcon className="size-4 mr-2" />
        Back to Manga List
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* MANGA IMAGE */}
        <div className="rounded-lg overflow-hidden shadow-lg bg-base-100">
          <img
            src={currentManga?.image}
            alt={currentManga?.title}
            className="size-full object-cover"
          />
        </div>

        {/* MANGA FORM */}
        <div className="card bg-base-100/80 backdrop-blur-lg shadow-xl border border-base-content/10">
          <div className="card-body">
            <h2 className="card-title text-2xl mb-6 font-bold tracking-tight">Edit Manga Listing</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateManga(id);
              }}
              className="space-y-6"
            >
              {/* MANGA TITLE */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Manga Title
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Enter manga title"
                  className="input input-bordered w-full focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              {/* AUTHOR */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Author
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Enter author name"
                  className="input input-bordered w-full focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  value={formData.author}
                  onChange={(e) =>
                    setFormData({ ...formData, author: e.target.value })
                  }
                />
              </div>

              <div className="flex gap-4">
                {/* VOLUME */}
                <div className="form-control flex-1">
                  <label className="label">
                    <span className="label-text text-base font-medium">
                      Volume
                    </span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="input input-bordered w-full focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    value={formData.volume}
                    onChange={(e) =>
                      setFormData({ ...formData, volume: e.target.value })
                    }
                  />
                </div>

                {/* CONDITION */}
                <div className="form-control flex-1">
                  <label className="label">
                    <span className="label-text text-base font-medium">
                      Condition
                    </span>
                  </label>
                  <select
                    className="select select-bordered w-full focus:border-primary focus:ring-1 focus:ring-primary transition-all"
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

              {/* PRODUCT PRICE */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Price
                  </span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className="input input-bordered w-full focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                />
              </div>

              {/* PRODUCT IMAGE URL */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-base font-medium">
                    Image URL
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="https://example.com/image.jpg"
                  className="input input-bordered w-full focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                />
              </div>

              {/* FORM ACTIONS */}
              <div className="flex justify-between mt-8">
                <button
                  type="button"
                  onClick={handleDelete}
                  className="btn btn-error btn-outline"
                >
                  <Trash2Icon className="size-4 mr-2" />
                  Delete Listing
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={
                    loading ||
                    !formData.title ||
                    !formData.author ||
                    !formData.condition ||
                    !formData.price ||
                    !formData.image
                  }
                >
                  {loading ? (
                    <span className="loading loading-spinner loading-sm" />
                  ) : (
                    <>
                      <SaveIcon className="size-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MangaPage;
