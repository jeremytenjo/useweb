import React from "react";
import Text from "@useweb/ui/Text";

export default function HomeText() {
  return (
    <Text
      text={"Student Games"}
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
