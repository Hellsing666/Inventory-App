import { Link } from "react-router-dom";
import { EditIcon, Trash2Icon } from "lucide-react";
import { useProductStore } from "../store/useProductStore";

const ProductCard = ({ product }) => {
  const { deleteProduct } = useProductStore();
  return (
    <div className="card bg-base-100/80 backdrop-blur-md shadow-lg hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] hover:shadow-primary/30 border border-base-content/10 hover:-translate-y-2 transition-all duration-300 group overflow-hidden">
      <figure className="relative pt-[56.25%] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title text-lg font-bold tracking-tight">{product.name}</h2>
        <p className="text-2xl font-mono text-primary flex items-center gap-1">
          <span className="text-sm opacity-50 font-sans">₹</span>
          {Number(product.price).toFixed(2)}
        </p>
        <div className="card-actions justify-end mt-4 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/product/${product.id}`}
            className="btn btn-outline btn-sm btn-info"
          >
            <EditIcon className="size-4" />
          </Link>
          <button
            className="btn btn-outline btn-sm btn-error"
            onClick={() => {
              deleteProduct(product.id);
            }}
          >
            <Trash2Icon className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductCard;
