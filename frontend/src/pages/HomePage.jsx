import { useEffect } from "react";
import { useProductStore } from "../store/useProductStore";
import ProductCard from "../components/ProductCard";
import AddProductModal from "../components/AddProductModal";
import { PlusCircleIcon, RefreshCwIcon, DatabaseIcon } from "lucide-react";

const HomePage = () => {
  const { products, loading, error, fetchProducts } = useProductStore();
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <button
          className="btn btn-primary shadow-lg hover:shadow-primary/50 transition-shadow duration-300"
          onClick={() =>
            document.getElementById("add_product_modal").showModal()
          }
        >
          <PlusCircleIcon className="h-5 w-5 mr-2" />
          Add Asset
        </button>
        <button className="btn btn-ghost btn-circle" onClick={fetchProducts}>
          <RefreshCwIcon className="size-5" />
        </button>
      </div>

      <AddProductModal />

      {error && <div className="alert alert-error mb-4">{error}</div>}

      {products.length === 0 && !loading && (
        <div className="flex flex-col justify-center items-center h-96 space-y-4 animate-fade-in">
          <div className="bg-base-200/50 backdrop-blur-md rounded-full p-6 shadow-[0_0_30px_rgba(0,0,0,0.1)] border border-base-content/10">
            <DatabaseIcon className="size-12 text-primary opacity-80" />
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-semibold ">Vault is empty</h3>
            <p className="text-gray-500 max-w-sm">
              Initiate your vault by adding the first digital asset.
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
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};
export default HomePage;
