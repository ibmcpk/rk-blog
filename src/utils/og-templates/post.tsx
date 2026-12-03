import { SITE } from "@config";
import type { CollectionEntry } from "astro:content";
import { ringDataUri } from "./ring";

export default (post: CollectionEntry<"ideas">) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#fbf8f2",
        color: "#2b2825",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <img src={ringDataUri} width="46" height="46" />
        <div style={{ fontSize: 30, fontWeight: 600 }}>{SITE.author}</div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 66,
          fontWeight: 600,
          lineHeight: 1.15,
          maxHeight: "62%",
          overflow: "hidden",
        }}
      >
        {post.data.title}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          fontSize: 24,
          color: "#746c62",
        }}
      >
        <div style={{ flex: 1, height: 2, background: "#e2dacb" }} />
        <div>{new URL(SITE.website).hostname}</div>
      </div>
    </div>
  );
};
