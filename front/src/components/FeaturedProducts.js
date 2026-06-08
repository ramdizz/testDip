import React, { useEffect, useState } from "react";
import { useCart } from "../auth/CartContext";
import { Link } from "react-router-dom";

function FeaturedProducts() {
  const [bookList, setBookList] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("http://localhost:5000/books/getBooks")
      .then((res) => res.json())
      .then((data) => setBookList(data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  const featuredBooks = bookList?.filter((book) => book.isFeautred === true);

  // Фильтрация: если searchQuery пустой — показываем все featured-товары,
  // иначе — фильтруем по вхождению в названии (без учёта регистра)
  const filteredBooks =
    searchQuery.trim() === ""
      ? featuredBooks
      : featuredBooks?.filter((book) =>
          book.title?.toLowerCase().includes(searchQuery.toLowerCase()),
        );

  return (
    <div className="mt-10">
      {/* Поле ввода поиска */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Найти товар..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F86D72]"
        />
      </div>

      <h3 className="my-6">Товары</h3>
      {message && (
        <div className="mb-4 p-3 rounded bg-green-100 text-green-700 text-center">
          {message}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks?.map((book) => (
          <div
            key={book._id}
            className="relative flex flex-col justify-between border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all h-full"
          >
            <Link to={`/bookDetails/${book?._id}`}>
              <img
                className="w-full h-[220px] object-cover rounded-lg"
                src={`http://localhost:5000/images/${book.coverImage}`}
                alt={book.title}
              />
              <h6 className="text-center my-3 min-h-[20px] line-clamp-2">
                {book.title}
              </h6>
            </Link>

            <span className="text-gray-400">{book?.author}</span>

            <strong className="text-[#F86D72]">
              {book?.price.toFixed(0)} ₽
            </strong>

            <div className="text-sm text-gray-500">Остаток: {book.stock}</div>

            <button
              onClick={() => {
                addToCart(book._id);
                setBookList((prev) =>
                  prev.map((b) =>
                    b._id === book._id ? { ...b, stock: b.stock - 1 } : b,
                  ),
                );
                setMessage("Товар добавлен в корзину");
                setTimeout(() => setMessage(""), 3000); // сброс сообщения через 3 сек
              }}
              disabled={book.stock === 0}
              className="mt-5 whitespace-nowrap w-full disabled:bg-gray-400"
            >
              {book.stock === 0 ? "Нет в наличии" : "Добавить в корзину"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FeaturedProducts;
