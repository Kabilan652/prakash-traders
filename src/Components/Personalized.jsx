import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import { SERVER_URL } from "../App";
import demoProducts from "../../DB/product.json";

//  SWITCH MODE
const USE_DEMO_DATA = true;

const Personalized = () => {
  const [data, setData] = useState([]);
  const category = localStorage.getItem("category");

  const fetchData = async () => {
    if (USE_DEMO_DATA) {
      let products = demoProducts.products;

      //  Filter by category
      if (category) {
        const filtered = products.filter(
          (p) => p.category?.toLowerCase() === category.toLowerCase()
        );
        products = filtered.length > 0 ? filtered : products;
      }

      setTimeout(() => setData(products), 500);
      return;
    }

    //  SERVER MODE
    try {
      // const res = await axios.get(`${SERVER_URL}/product?category=${category}`);
      // setData(res.data.product);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [category]);

  if (data.length === 0) return null;

  return (
    <div className="container mx-auto my-6 px-2">
      <center>
        <p className="text-xl font-bold border-2 rounded-xl px-4 py-2 w-fit mb-6">
          Recommendations for You!
        </p>
      </center>

      {/*  Responsive Grid */}
<div className="
  grid 
  grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6
  gap-y-7     /* top-bottom spacing */
  gap-x-0     /* left-right spacing */
  sm:gap-x-3
  md:gap-x-4
  place-items-center
">
        {data.map((product) => (
          <ProductCard key={product._id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default Personalized;
