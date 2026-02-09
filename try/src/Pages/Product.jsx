import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import { Route, Routes, useParams } from "react-router-dom";
import Breadcrum from "../Components/Breadcrums/Breadcrum";
import ProductDisplay from "../Components/ProductDisplay/ProductDisplay";
import all_product from "../Components/Assets/all_product";
// import product1 from "../Components/Assets/data";
import DescriptionBox from "../Components/DescriptionBox/DescriptionBox";
import RelatedProduct from "../Components/RelatedProduct/RelatedProduct";
const Product = () => {
  // const {all_product} = useContext(ShopContext);
  const { productId } = useParams();
  const product = all_product.find((e) => e.id === Number(productId));
  // const data = product1.find((e) => e.id === Number(productId));

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product} />
       <DescriptionBox />
     <RelatedProduct category={product.category} />
     
    </div>
  );
};

export default Product;
