import Navbar from "./Navbar/Navbar";
import { useEffect, useState } from "react";
import { Product } from "@generated/index";
import { Trash2 } from "lucide-react";

const CartPage = () => {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartitem") || "[]");
    setCartItems(savedCart);
  }, []);

  const increase = () => {
    setQuantity(quantity + 1);
  };

  const deleteProduct = (index) => {
    const updatedProducts = cartItems.filter((item, i) => i !== index);
    setCartItems(updatedProducts);
    localStorage.setItem("cartitem", JSON.stringify(updatedProducts));
  };

  return (
    <>
      <div className="min-h-screen bg-[#1e251b] text-white">
        <Navbar />
        <div className="flex justify-center items-start pt-16 px-4 pb-20">
          <div className="w-full max-w-4xl bg-white mt-10 text-black rounded-xl shadow-lg p-8">
            <h1 className="text-3xl font-bold mb-6 text-center">
              Your Cart Items
            </h1>

            <div className="grid grid-cols-5 gap-10 font-semibold text-gray-700 border-b pb-2 mb-4">
              <div>Title</div>
              <div>Price</div>
              <div>Quantity</div>
              <div>Total</div>
              <div>Remove</div>
            </div>

            {cartItems.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-5 gap-10 items-center text-gray-800"
              >
                <div>{item.Title}</div>
                <div>${item.Price}</div>
                <div className="flex items-center border border-gray-300 rounded-md overflow-hidden w-fit">
                  <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg font-semibold">
                    -
                  </button>
                  <span className="px-4 py-1 text-lg font-medium border-l border-r border-gray-300">
                    {quantity}
                  </span>
                  <button
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg font-semibold"
                    onClick={increase}
                  >
                    +
                  </button>
                </div>

                <div>${item.Price}</div>
                <Trash2
                  className="text-red-600 w-5 h-5"
                  onClick={() => deleteProduct(index)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPage;
