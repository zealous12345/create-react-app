import product from "./product.jsx";

const Image = () => {
  return (
    <div className="product-image">
      <img src={product.image} alt={product.name} />
    </div>
  );
};

export default Image;
