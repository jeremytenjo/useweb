import React from "react";
import Text from "@useweb/ui/Text";

export default function TitleText() {
  return (
    <Text
      text={"Issue"}
      sx={{
        display: "grid",
        width: "33.9px",
        height: "16px",
        fontWeight: 600,
        fontSize: 14,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeightPx: "14px",
      }}
    />
  );
}
