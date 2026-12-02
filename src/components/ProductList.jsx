import { useDispatch } from "react-redux";
import { addToCart } from '../features/cart/cartSlice'

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 599,
    image: "https://placehold.co/400x300?text=Headphones",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 899,
    image: "https://placehold.co/400x300?text=Smart+Watch",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 450,
    image: "https://placehold.co/400x300?text=Speaker",
  },
  {
    id: 4,
    name: "Laptop Backpack",
    price: 350,
    image: "https://placehold.co/400x300?text=Backpack",
  },
];

function ProductList() {
  const dispatch = useDispatch();

  return (
    <section id="shop" className="max-w-7xl mx-auto px-8 py-12">
      <h2 className="text-3xl font-bold mb-8">
        Our Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">
                {product.name}
              </h3>

              <p className="text-blue-600 font-bold mt-2">
                R{product.price}
              </p>

              <button
                onClick={() => dispatch(addToCart(product))}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;
