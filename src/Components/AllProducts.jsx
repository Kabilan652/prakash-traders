import axios from "axios";
import { useEffect, useState } from "react";
import { SERVER_URL } from "../App";
import ProductCard from "./ProductCard";

const AllProducts = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios.get(`${SERVER_URL}/products`);
      setData(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mx-auto my-6 px-2">
      <h1 className="text-lg md:text-xl font-bold text-center mb-6">
        OUR BEST PRODUCTS
      </h1>

      {/* 🔥 SAME GRID STYLE AS PERSONALIZED */}
      <div
        className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          lg:grid-cols-6
          gap-y-7
          gap-x-0
          sm:gap-x-3
          md:gap-x-4
          place-items-center
        "
      >
        {data.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </div>
  );
};

export default AllProducts;
