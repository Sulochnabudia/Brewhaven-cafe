export default function MenuCard({ item }) {
  return (
    <article className="menu-card">
      <div className="menu-card-img">{item.image}</div>
      <div className="menu-card-body">
        <span className="menu-category-tag">{item.category}</span>
        <div className="menu-card-header">
          <h3>{item.name}</h3>
          <span className="menu-price">Rs {item.price}</span>
        </div>
        <p className="menu-desc">{item.description}</p>
      </div>
    </article>
  );
}
