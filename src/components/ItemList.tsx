import type { ListItem } from "../types";

type ItemListProps = {
  heading: string;
  items: ListItem[];
  onItemRemove: (itemId: string) => void;
};

const ItemList = ({ heading, items, onItemRemove }: ItemListProps) => {
  return (
    <section className="card">
      <h2>{heading}</h2>

      {items.length === 0 ? (
        <p className="empty-text">Nothing added yet.</p>
      ) : (
        <ul className="item-list">
          {items.map((item) => (
            <li key={item.id} className="item-row">
              <span>
                <strong>{item.time}</strong> · {item.title}
                <small>{item.subtitle}</small>
              </span>
              <button
                type="button"
                className="remove-button"
                aria-label={`Remove ${item.title}`}
                onClick={() => onItemRemove(item.id)}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ItemList;