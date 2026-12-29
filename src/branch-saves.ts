import { useEffect, useState } from "react";

type Discovery = { hash: string; title: string };
const key = "philosoflow.branches.v1";

function load(): Discovery[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(data))
      return data.filter(
        (item) =>
          typeof item?.hash === "string" &&
          /^#[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(item.hash) &&
          typeof item.title === "string",
      );
  } catch {}
  return [];
}

export function useBranchSaves() {
  const [items, setItems] = useState(load);
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    function refresh() {
      setItems(load());
    }
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);
  function write(next: Discovery[]) {
    setItems(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }
  function toggle(item: Discovery) {
    write(items.some((i) => i.hash === item.hash) ? items.filter((i) => i.hash !== item.hash) : [item, ...items]);
  }
  return { items, temporary, toggle, clear: () => write([]) };
}
