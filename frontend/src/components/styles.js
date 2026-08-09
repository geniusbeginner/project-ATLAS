// Project ATLAS - Ledger theme

export const colors = {
  ink: "#F7F7F3",
  panel: "#FFFFFF",
  line: "#E5E2D9",
  brass: "#B8873B",
  moss: "#3D8361",
  wine: "#A3453F",
  bone: "#22262E",
  mist: "#6B7078",
};

export const fontSerif = "'Fraunces', Georgia, serif";
export const fontSans = "'Inter', system-ui, sans-serif";

export const card = {
  background: colors.panel,
  border: `1px solid ${colors.line}`,
  borderRadius: "12px",
  padding: "24px 26px",
  marginBottom: "18px",
  color: colors.bone,
  fontFamily: fontSans,
  boxShadow: "0 1px 3px rgba(20,20,10,0.05)",
};

export const cardTitle = {
  fontFamily: fontSerif,
  fontStyle: "italic",
  fontWeight: 500,
  fontSize: "17px",
  letterSpacing: "0.3px",
  color: colors.bone,
  marginBottom: "16px",
  paddingBottom: "12px",
  borderBottom: `1px solid ${colors.brass}55`,
};

export const badge = (color) => ({
  display: "inline-block",
  padding: "5px 13px",
  borderRadius: "20px",
  fontSize: "12px",
  fontFamily: fontSans,
  fontWeight: 600,
  letterSpacing: "0.3px",
  background: color + "1a",
  color: color,
  border: `1px solid ${color}55`,
});

export const chip = {
  display: "inline-block",
  padding: "7px 14px",
  margin: "4px 7px 4px 0",
  borderRadius: "8px",
  background: "#F1EFE7",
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