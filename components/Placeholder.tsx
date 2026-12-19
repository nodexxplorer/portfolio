/* eslint-disable @next/next/no-img-element */
type Props = { src?: string; label: string; ratio?: string; alt?: string };

/** Shows an image when `src` is set, otherwise a labelled placeholder box. */
export default function Picture({ src, label, ratio = "16 / 10", alt }: Props) {
  return (
    <div className="pic" style={{ aspectRatio: ratio }}>
      {src ? (
        <img src={src} alt={alt ?? label} loading="lazy" />
      ) : (
        <span className="pic__label mono">{label}</span>
      )}
    </div>
  );
}
