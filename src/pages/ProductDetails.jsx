import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import products from "../products";

function ProductDetails() {

  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("");

  if (!product) {
    return <h2>Product not found</h2>;
  }

  const handleAddToCart = () => {
    console.log({
      product,
      quantity,
      selectedSize
    });
  };

  return (
    <div className="product-details">

      <Link to="/shop">Back to Shop</Link>

      <div className="product-container">

        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">

          <p>{product.category}</p>

          <h1>{product.name}</h1>

          <h2>
            ₦{product.price.toLocaleString()}
          </h2>

          <p>⭐ {product.rating} / 5</p>

          <p>{product.description}</p>

          <p>
            {product.stock > 0
              ? "In Stock"
              : "Out of Stock"}
          </p>

          {product.sizes.length > 0 && (
            <div>
              <h4>Select Size</h4>

              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={
                    selectedSize === size ? "active" : ""
                  }
                >
                  {size}
                </button>
              ))}
            </div>
          )}

          <h4>Quantity</h4>

          <button onClick={() => setQuantity(Math.max(1, quantity - 1))
            }
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            onClick={() =>
              setQuantity(
                Math.min(product.stock, quantity + 1)
              )
            }
            disabled={quantity >= product.stock}
          >
            +
          </button>

          <br /><br />

          <button
            onClick={handleAddToCart}
            disabled={
              product.stock === 0 ||
              (product.sizes.length > 0 && !selectedSize)
            }
          > Add to Cart </button>

          <button disabled={product.stock === 0}>  Buy Now </button>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;