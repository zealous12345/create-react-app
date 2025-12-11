import product from "./product.jsx";

const Price = () => {
  return (
    <div className="product-price">
      <p className="price-tag">{product.price}</p>
    </div>
  );
};

export default Price;
