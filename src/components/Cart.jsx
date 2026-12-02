import { useSelector, useDispatch } from 'react-redux';

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from '../features/cart/cartSlice';

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section id="cart" className="max-w-7xl mx-auto px-8 py-12">

      <h2 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-600">
          Your cart is empty. Start shopping!
        </p>
      ) : (
        <div className="space-y-6">

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center gap-6 bg-white p-4 rounded-lg shadow"
            >

              <img
                src={item.image}
                alt={item.name}
                className="w-32 h-32 object-cover rounded"
              />

              <div className="flex-1">
                <h3 className="text-xl font-semibold">
                  {item.name}
                </h3>

                <p className="text-blue-600 font-bold mt-2">
                  R{item.price}
                </p>

                <div className="flex items-center gap-4 mt-4">

                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >
                    +
                  </button>

                </div>
              </div>

              <button
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Remove
              </button>

            </div>
          ))}

          <div className="text-right border-t pt-6">

            <h3 className="text-2xl font-bold">
              Total: R{total.toFixed(2)}
            </h3>

            <button
              onClick={() => dispatch(clearCart())}
              className="mt-4 bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
            >
              Clear Cart
            </button>

          </div>

        </div>
      )}

    </section>
  );
}

export default Cart;
