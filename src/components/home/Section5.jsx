import React from "react";

const products = [
  {
    id: 1,
    name: "Product One",
    description: "Short product description",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG7OqzEHMqtdZWmMK6PY4nmd5VWy2Yl5f7lw&s",
  },
  {
    id: 2,
    name: "Product Two",
    description: "Short product description",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlcc954rxE6au98lHKwLC71sX2NkgzD6ACsQ&s",
  },
  {
    id: 3,
    name: "Product Three",
    description: "Short product description",
    image: "https://media.istockphoto.com/id/1034954168/photo/boat-propellerl-gears-and-ropes.jpg?s=612x612&w=0&k=20&c=-Cm7NwoSnmTA05T0-lv1klcln34U9kSKH4-e-WTfx8U=",
  },
  {
    id: 4,
    name: "Product Four",
    description: "Short product description",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8VCzd-2pS9Ukno8COPTvuA8lYJpKvHgbKFQ&s",
  },
];

const Products = () => {
  return (
    <section className="bg-[#071a26] py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-white text-3xl font-bold text-center mb-10">
          Our Products
        </h2>

        <div className="relative">
          <div className="flex gap-6 w-max animate-scroll">
            {[...products, ...products].map((product, index) => (
              <div
                key={index}
                className="min-w-[260px] h-[200px] bg-[#0d2a3d] rounded-xl  text-white"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="rounded-lg mb-4 w-full h-50 object-cover"
                />
               
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
