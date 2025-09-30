import Item from "./Item";

export default function ItemList({ products }) {
  return (
    <div className="item-list">
      {products.map((prod) => (
        <Item key={prod.id} {...prod} />
      ))}
    </div>
  );
}
