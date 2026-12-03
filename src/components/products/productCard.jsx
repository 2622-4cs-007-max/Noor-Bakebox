// import Badge from "./Badge";

// function ProductCard({ image, name, price, description }) {
//   return (
//     <div className="product-card">

//       <img src={image} alt={description} />

//       <Badge text="Best Seller" />

//       <h2>{name}</h2>

//       <p>Rs {price}</p>

//     </div>
//   );
// }

// export default ProductCard;
import Badge from "./Badge";


function ProductCard({ image, name, price, description,inStock,left }) {
    return (
        <div className="product-card">


            <img src={image} alt={description} />


            <Badge text="Best Seller" />


            <h2>{name}</h2>


            <p>Rs {price}</p>
            {!inStock && <span className="sold-out">Sold Out</span>}
            {inStock ? (
    <button>Add to Cart</button>
) : (
    <button disabled>Unavailable</button>
)}
{inStock && left < 5 && (
    <p>Only {left} left!</p>
)}


        </div>
    );
}


export default ProductCard;