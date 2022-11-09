import React from "react";
import Text from "@useweb/ui/Text";

export default function LabelText() {
  return (
    <Text
      text={"Start Creating "}
      sx={{
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Poppins",
        lineHeight: "24px",
      }}
    />
  );
}
