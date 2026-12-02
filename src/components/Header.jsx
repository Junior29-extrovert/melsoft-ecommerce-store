import { useSelector } from 'react-redux'
import { ShoppingCart } from 'lucide-react'

function Header() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="bg-white shadow-md px-8 py-4">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">
          MELSOFT STORE
        </h1>

        <div className="flex items-center gap-8">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>

          <a href="#cart" className="relative">
            <ShoppingCart size={25} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;