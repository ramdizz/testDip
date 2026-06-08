import React, { useState } from "react";
import { useCart } from "../auth/CartContext";

function CartPage() {
  const { cart, updateCart, removeFromCart, clearCart } = useCart();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleOrder = async () => {
    await clearCart();

    setShowSuccess(true);

    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  if (!cart || cart.items.length === 0) {
    return (
      <>
        {showSuccess && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-green-500 text-white px-8 py-4 rounded-xl shadow-lg font-medium">
              ✅ Заказ успешно оформлен
            </div>
          </div>
        )}

        <div className="min-h-screen flex items-center justify-center mt-48">
          <p className="text-gray-500 text-lg">🛒 Ваша корзина пуста</p>
        </div>
      </>
    );
  }

  return (
    <div className="mt-5 min-h-screen p-10">
      <h3 className="my-5">Корзина</h3>

      <div className="space-y-4">
        {cart?.items?.map((item) => (
          <div
            key={item._id}
            className="flex items-center gap-4 border rounded-lg p-4 shadow-sm bg-white"
          >
            <img
              src={`http://localhost:5000/images/${item?.book?.coverImage}`}
              className="rounded w-24 h-32 object-cover"
              alt={item?.book?.title}
            />

            <div className="flex-1">
              <h2 className="font-semibold">{item?.book?.title}</h2>
              <p className="text-gray-500">{item?.book?.author}</p>

              <p className="text-[#F86D72] font-bold">
                {item?.book?.price.toFixed(0)} ₽
              </p>

              <div className="flex items-center gap-2 mt-2">
                <button
                  className="w-10 h-10 p-0 disabled:opacity-50"
                  disabled={item?.quantity <= 1}
                  onClick={() => updateCart(item?.book._id, item?.quantity - 1)}
                >
                  -
                </button>

                <span className="font-medium">{item?.quantity}</span>

                <button
                  className="w-10 h-10 p-0"
                  onClick={() => updateCart(item?.book._id, item?.quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[#F86D72] font-semibold mb-2">
                Всего: {(item?.price * item?.quantity).toFixed(0)} ₽
              </p>

              <button onClick={() => removeFromCart(item.book._id)}>
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={handleOrder}
          className="px-8 py-3 min-w-[180px] text-lg"
        >
          Заказать
        </button>
      </div>
    </div>
  );
}

export default CartPage;
