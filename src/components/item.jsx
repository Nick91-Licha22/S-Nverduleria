
import ButtonAddToCart from "./ButtonAddToCart";
import StateComponent from "./StateComponent";

function Item({ title, img, price }) {
  return (
    <div className="item-card">
      <h2 className="item-card-title">{title}</h2>
      <img className="item-card-img" src={img} alt={title} />
      <h3 className="item-card-price">Precio: ${price}</h3>
      <StateComponent />
      <ButtonAddToCart />
    </div>
  );
}

export default Item;