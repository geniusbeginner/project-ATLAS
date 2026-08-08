// Project ATLAS — Plum & Brass theme

export const colors = {
  ink: "#15141b",
  panel: "#1e1c26",
  line: "#322f3d",
  brass: "#c9a15a",
  moss: "#7a9a72",
  wine: "#a15252",
  bone: "#efe9e1",
  mist: "#9d97a8",
};

export const fontSerif = "'Fraunces', Georgia, serif";
export const fontSans = "'Inter', system-ui, sans-serif";

export const card = {
  background: colors.panel,
  border: `1px solid ${colors.line}`,
  borderRadius: "14px",
  padding: "22px",
  marginBottom: "16px",
  color: colors.bone,
  fontFamily: fontSans,
};

export const cardTitle = {
  fontFamily: fontSerif,
  fontStyle: "italic",
  fontWeight: 500,
  fontSize: "17px",
  letterSpacing: "0.3px",
  color: colors.bone,
  marginBottom: "14px",
  paddingBottom: "10px",
  borderBottom: `1px solid ${colors.brass}55`,
};

export const badge = (color) => ({
  display: "inline-block",
  padding: "4px 12px",
  borderRadius: "20px",
  fontSize: "12px",
  fontFamily: fontSans,
  fontWeight: 600,
  letterSpacing: "0.3px",
  background: color + "1f",
  color: color,
  border: `1px solid ${color}55`,
});

export const chip = {
  display: "inline-block",
  padding: "6px 13px",
  margin: "4px 6px 4px 0",
  borderRadius: "8px",
  background: "#262432",
  border: `1px solid ${colors.line}`,
  fontSize: "13px",
  fontFamily: fontSans,
  color: colors.bone,
};

export const verdictColor = (v = "") => {
  const s = v.toLowerCase();
  if (s.includes("high") || s.includes("well") || s.includes("opportunity"))
    return colors.moss;
  if (s.includes("low") || s.includes("dominated") || s.includes("over"))
    return colors.wine;
  return colors.brass;
};