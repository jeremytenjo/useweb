import React from "react";
import Text from "@useweb/ui/Text";

export default function ButtonText() {
  return (
    <Text
      text={"Start Creating"}
      sx={{
        color: "rgba(0, 31, 69, 1)",
        fontWeight: 500,
        fontSize: 15,
        textAlign: "CENTER",
        fontFamily: "Poppins",
        lineHeight: "24px",
      }}
    />
  );
}
