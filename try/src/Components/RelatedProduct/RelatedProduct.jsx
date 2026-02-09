import React from "react";
import "./RelatedProduct.css";
import data_product from "../Assets/data";
import Item from "../Item/Item";

const RelatedProduct = ({ category }) => {
  // First, ensure we have a valid category
  if (!category) return <div>No category selected</div>;

  // Normalize the category name for consistent comparison
  const normalizeCategory = (cat) => {
    return cat.toLowerCase().trim();
  };

  const targetCategory = normalizeCategory(category);

  // Filter products by the normalized category
  const filteredProducts = data_product.filter((item) => {
    if (!item.category) return false;
    return normalizeCategory(item.category) === targetCategory;
  });

  return (
    <div className="relatedproducts">
      <h1>Related Products</h1>
      <hr />
      <div className="relatedproduct-item">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item, i) => (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              old_price={item.old_price}
              new_price={item.new_price}
              image={item.image}
            />
          ))
        ) : (
          <p>No related products found in the {category} category.</p>
        )}
      </div>
    </div>
  );
};

export default RelatedProduct;
