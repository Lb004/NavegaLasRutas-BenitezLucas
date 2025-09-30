import { useCart } from "../context/CartContext";

export default function CartWidget() {
  const { getTotalQuantity } = useCart();
  const totalQuantity = getTotalQuantity();

  return (
    <div className="cart-widget">
      🛒
      {totalQuantity > 0 && <span className="cart-badge">{totalQuantity}</span>}
    </div>
  );
}
