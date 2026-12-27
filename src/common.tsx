import type {Person} from "./data";
export function Portrait({ p, eager = false }: { p: Person; eager?: boolean }) {
  return (
    <span className={"portrait " + p.tradition}>
      <span className="portrait-frame">
        <img
          src={`/portraits/${p.id}.webp`}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </span>
    </span>
  );
}

export function navClick(e: React.MouseEvent, fn: () => void) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
    return;
  e.preventDefault();
  fn();
}

