import React from "react";
import Text from "@useweb/ui/Text";

export default function LandingsText() {
  return (
    <Text
      text={"Pricing"}
      sx={{
        display: "grid",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Poppins",
        lineHeight: "24px",
      }}
    />
  );
}
