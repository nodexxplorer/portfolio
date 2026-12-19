type Item = { title: string; body: string };

export default function Accordion({ items }: { items: Item[] }) {
  return (
    <div className="accordion">
      {items.map((item, i) => (
        <details key={item.title} open={i === 0}>
          <summary>
            {item.title}
            <span className="plus mono" aria-hidden="true">+</span>
          </summary>
          <p>{item.body}</p>
        </details>
      ))}
    </div>
  );
}
