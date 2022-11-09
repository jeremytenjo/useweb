import React from "react";
import Text from "@useweb/ui/Text";

export default function PagesText() {
  return (
    <Text
      text={"About"}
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
