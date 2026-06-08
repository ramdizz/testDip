import React, { useEffect, useState } from "react";
import { useCart } from "../auth/CartContext";
import { Link } from "react-router-dom";

function DiscountPercent() {
  const [bookList, setBookList] = useState([]);
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("http://localhost:5000/books/getBooks")
      .then((res) => res.json())
      .then((data) => setBookList(data))
      .catch((err) => console.error("Ошибка в загрузке товара:", err));
  }, []);

  const discountPercent = bookList?.filter((book) => book.discountPercent > 0);

    return <div className='mt-10'></div>
}

export default DiscountPercent;
