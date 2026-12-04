import { SITE } from "@config";
import { nuqtaDataUri } from "./nuqta";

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
        background: "#102e34",
        color: "#f6f3e8",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <img src={nuqtaDataUri} width="56" height="56" />
        <div style={{ fontSize: 36, fontWeight: 600 }}>{SITE.title}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ fontSize: 62, fontWeight: 600, lineHeight: 1.15 }}>
          Maths · Chemistry · Physics · Lahore
        </div>
        <div style={{ fontSize: 30, lineHeight: 1.45, color: "#becfc7" }}>
          Notes for students, a few ideas, and how learning works.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          fontSize: 24,
          color: "#a7bcb1",
        }}
      >
        <div style={{ flex: 1, height: 2, background: "#53746c" }} />
        <div>{new URL(SITE.website).hostname}</div>
      </div>
    </div>
  );
};
