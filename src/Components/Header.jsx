import { ShoppingCart } from "lucide-react";

const Header = () => {
  return (
    <header className="w-full bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="text-4xl font-bold text-yellow-500">
          blinkit
        </div>

        {/* Location */}
        <div>
          <h2 className="text-xl font-bold">
            Delivery in 8 minutes
          </h2>
          <p className="text-sm text-gray-600">
            V3RF+CQJ, Uttardhona, Uttar Pradesh ▼
          </p>
        </div>

        {/* Search */}
        <div className="flex-1 mx-8">
          <input
            type="text"
            placeholder='Search "chocolate"'
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Login */}
        <button className="text-lg font-medium hover:text-green-600">
          Login
        </button>

        {/* Cart */}
        <button className="ml-4 bg-green-600 text-white px-5 py-3 rounded-lg flex items-center gap-2">
          <ShoppingCart size={20} />
          My Cart
        </button>

      </div>
    </header>
  );
};

export default Header;
