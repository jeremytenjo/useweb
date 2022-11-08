import React from "react";
import Text from "@useweb/ui/Text";

export default function WidgetByText() {
  return (
    <Text
      text={"Widget by"}
      sx={{
        display: "grid",
        width: "44.09px",
        height: "11px",
        fontWeight: 400,
        fontSize: 10,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeightPx: "16.25px",
      }}
    />
  );
}
