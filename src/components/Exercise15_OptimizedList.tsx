import React, { useCallback, useMemo, useState } from "react";

type Item = { id: string; label: string };

const ListItem = React.memo(({ item, onDelete }: { item: Item; onDelete: (id: string) => void }) => {
  console.log("Render item", item.id);
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: 6 }}>
      <span>{item.label}</span>
      <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
  );
});

export default function OptimizedList() {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState("");

  const handleDelete = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const filtered = useMemo(
    () => items.filter((i) => i.label.toLowerCase().includes(filter.toLowerCase())),
    [items, filter]
  );

  return (
    <div>
      <input
        placeholder="Filter"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <button
        onClick={() =>
          setItems((p) => [...p, { id: crypto.randomUUID(), label: `Item ${p.length + 1}` }])
        }
      >
        Add
      </button>
      {filtered.map((item) => (
        <ListItem key={item.id} item={item} onDelete={handleDelete} />
      ))}
    </div>
  );
}
