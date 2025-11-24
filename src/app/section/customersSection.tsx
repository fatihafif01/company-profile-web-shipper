"use client";

export default function CustomerSection() {
  return (
    <section
      id="customers"
      className="py-32 px-10 bg-black border-t border-white/10"
    >
      <h1 className="text-4xl font-bold mb-10">Customers</h1>

      <div className="grid md:grid-cols-4 gap-10">
        {["Tokopedia", "Shopee", "Blibli", "Lazada"].map((brand, i) => (
          <div
            key={i}
            className="p-6 bg-white/5 border border-white/10 text-center rounded-xl"
          >
            <p className="text-xl font-bold">{brand}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
