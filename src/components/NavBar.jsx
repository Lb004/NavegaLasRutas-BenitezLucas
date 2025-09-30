import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

export default function NavBar() {
  return (
    <nav>
      <Link to="/">Inicio</Link>
      <Link to="/category/electronics">Electrónica</Link>
      <Link to="/category/clothing">Ropa</Link>
      <Link to="/category/books">Libros</Link>
      <CartWidget />
    </nav>
  );
}
