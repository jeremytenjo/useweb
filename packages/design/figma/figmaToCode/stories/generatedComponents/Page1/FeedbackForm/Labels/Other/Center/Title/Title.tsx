import React from "react";
import Text from "@useweb/ui/Text";

export default function TitleText() {
  return (
    <Text
      text={"Other"}
      sx={{
        display: "grid",
        fontWeight: 600,
        fontSize: 14,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "14px",
      }}
    />
  );
}
