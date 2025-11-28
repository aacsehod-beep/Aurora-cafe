import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-amber-600 text-white p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">☕ Aurora Cafe</h1>
          <nav className="space-x-4 flex items-center">
            <Link href="/" className="hover:text-amber-100">
              Home
            </Link>
            <Link href="#menu" className="hover:text-amber-100">
              Menu
            </Link>
            <Link href="/customer/login" className="hover:text-amber-100">
              Customer
            </Link>
            <Link href="/admin/login" className="bg-white text-amber-600 px-4 py-2 rounded font-semibold hover:bg-amber-50">
              Admin
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">Welcome to Aurora Cafe</h2>
          <p className="text-lg text-slate-600 mb-8">
            Experience the finest coffee and pastries in town
          </p>
          <div className="space-x-4">
            <Link href="/customer/login">
              <button className="bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700">
                Order Now
              </button>
            </Link>
            <button className="border-2 border-amber-600 text-amber-600 px-8 py-3 rounded-lg font-semibold hover:bg-amber-50">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section id="menu" className="py-16 max-w-7xl mx-auto px-4">
        <h3 className="text-3xl font-bold text-slate-900 mb-8 text-center">Featured Items</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Espresso", price: "$3.50", desc: "Classic double shot espresso" },
            { name: "Cappuccino", price: "$4.50", desc: "Espresso with steamed milk" },
            { name: "Croissant", price: "$3.00", desc: "Buttery French pastry" },
            { name: "Latte", price: "$4.75", desc: "Smooth espresso with silky milk" },
            { name: "Blueberry Muffin", price: "$3.50", desc: "Fresh blueberry muffin" },
            { name: "Iced Coffee", price: "$4.00", desc: "Chilled espresso with ice" },
          ].map((item, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition">
              <div className="h-40 bg-amber-100 rounded-lg mb-4" />
              <h4 className="text-lg font-semibold text-slate-900">{item.name}</h4>
              <p className="text-slate-600 text-sm mb-3">{item.desc}</p>
              <div className="flex justify-between items-center">
                <span className="text-amber-600 font-bold">{item.price}</span>
                <Link href="/customer/login">
                  <button className="bg-amber-600 text-white px-4 py-2 rounded hover:bg-amber-700">
                    Add to Cart
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 Aurora Cafe. All rights reserved.</p>
          <p className="text-slate-400 mt-2">☕ Crafted with love</p>
        </div>
      </footer>
    </div>
  );
}
