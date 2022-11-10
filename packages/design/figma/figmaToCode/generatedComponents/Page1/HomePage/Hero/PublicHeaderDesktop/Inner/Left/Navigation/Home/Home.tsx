import React from "react";
import Text from "@useweb/ui/Text";

export default function HomeText() {
  return (
    <Text
      text={"Home"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Poppins",
        lineHeight: "24px",
      }}
    />
  );
}
