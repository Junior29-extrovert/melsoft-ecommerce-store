import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';


function App() {
  return (
    <div>
      <Header />

      <main id="home" className="min-h-screen bg-gray-100 p-8">
        <h2 className="text-3xl font-bold">
          Welcome to Melsoft Store
        </h2>

        <p className="mt-4 text-gray-600">
          Discover amazing products at great prices.
        </p>
      </main>
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;
