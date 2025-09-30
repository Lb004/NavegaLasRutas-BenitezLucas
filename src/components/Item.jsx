import { Link } from "react-router-dom";

export default function Item({ id, name, price, image }) {
  return (
    <div className="item-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>Precio: ${price}</p>
      <Link to={`/item/${id}`}>Ver detalle</Link>
    </div>
  );
}
