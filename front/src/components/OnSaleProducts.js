import React, { useEffect, useState } from "react";
import { useCart } from "../auth/CartContext";
import { Link } from "react-router-dom";

function OnSaleProducts() {
  const [bookList, setBookList] = useState([]);
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("http://localhost:5000/books/getBooks")
      .then((res) => res.json())
      .then((data) => setBookList(data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  const isOnSale = bookList?.filter((book) => book.isOnSale === true);

    return <div className='mt-10'></div>
}

export default OnSaleProducts;
