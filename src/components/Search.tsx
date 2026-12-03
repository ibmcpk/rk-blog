import Fuse from "fuse.js";
import { useEffect, useMemo, useRef, useState } from "react";

export type SearchItem = {
  title: string;
  description: string;
  href: string;
  kind: string;
};

interface Props {
  searchList: SearchItem[];
}

export default function SearchBar({ searchList }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputVal, setInputVal] = useState("");
  const [results, setResults] = useState<SearchItem[] | null>(null);

  const fuse = useMemo(
    () =>
      new Fuse(searchList, {
        keys: ["title", "description", "kind"],
        minMatchCharLength: 2,
        threshold: 0.35,
      }),
    [searchList]
  );

  // Start from ?q=… if the page was linked with a query.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("q");
    if (query) setInputVal(query);
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const query = inputVal.trim();
    setResults(
      query.length > 1 ? fuse.search(query).map(({ item }) => item) : null
    );

    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
  }, [inputVal, fuse]);

  return (
    <div>
      <label htmlFor="search-input" className="label block">
        Search
      </label>
      <input
        id="search-input"
        ref={inputRef}
        type="search"
        name="search"
        value={inputVal}
        onChange={e => setInputVal(e.currentTarget.value)}
        autoComplete="off"
        placeholder="a topic, a title, a word…"
        className="mt-2 w-full border-0 border-b border-rule bg-transparent py-2 text-lg text-ink placeholder:italic placeholder:text-ink-3 focus:border-accent"
      />

      <p className="label mb-0 mt-4" aria-live="polite">
        {results === null
          ? `${searchList.length} items`
          : `${results.length} ${results.length === 1 ? "result" : "results"}`}
      </p>

      {results && results.length === 0 && (
        <p className="mt-4 text-ink-2">
          Nothing by that name. Try a shorter word, or a subject such as
          “integration” or “moles”.
        </p>
      )}

      <ul className="toc mt-2">
        {results?.map(item => (
          <li className="toc-row" key={item.href}>
            <a href={item.href} className="toc-link">
              <span className="toc-title">{item.title}</span>
              <span className="toc-leader" aria-hidden="true"></span>
              <span className="toc-meta">{item.kind}</span>
            </a>
            <p className="toc-desc">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
