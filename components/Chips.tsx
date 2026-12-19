export default function Chips({ items, small = false }: { items: string[]; small?: boolean }) {
  return (
    <div className="chips">
      {items.map((t) => (
        <span key={t} className={small ? "chip chip--sm" : "chip"}>{t}</span>
      ))}
    </div>
  );
}
