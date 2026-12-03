import { SITE } from "@config";
import { ringDataUri } from "./ring";

export default () => {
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
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <img src={ringDataUri} width="56" height="56" />
        <div style={{ fontSize: 36, fontWeight: 600 }}>{SITE.title}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ fontSize: 62, fontWeight: 600, lineHeight: 1.15 }}>
          Maths · Chemistry · Physics · Lahore
        </div>
        <div style={{ fontSize: 30, lineHeight: 1.45, color: "#5f584f" }}>
          Notes for students, a few ideas, and how learning works.
        </div>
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
