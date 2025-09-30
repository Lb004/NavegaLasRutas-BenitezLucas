import { useState } from "react";
import { useCart } from "../context/CartContext";
import ItemCount from "./ItemCount";

export default function ItemDetail({ id, name, price, category, image }) {
  const [quantityAdded, setQuantityAdded] = useState(0);
  const { addToCart } = useCart();

  const handleAdd = (quantity) => {
    setQuantityAdded(quantity);
    addToCart({ id, name, price, image }, quantity);
    alert(`Se agregaron ${quantity} unidades de ${name} al carrito`);
  };

  return (
    <div className="item-detail">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>Categoría: {category}</p>
      <p>Precio: ${price}</p>

      {quantityAdded > 0 ? (
        <div className="added-confirmation">
          <p>✅ Agregaste {quantityAdded} unidades al carrito</p>
        </div>
      ) : (
        <ItemCount stock={10} initial={1} onAdd={handleAdd} />
      )}
    </div>
  );
}
