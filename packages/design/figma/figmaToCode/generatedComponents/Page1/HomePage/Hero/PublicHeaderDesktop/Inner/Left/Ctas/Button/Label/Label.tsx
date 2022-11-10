import React from "react";
import Text from "@useweb/ui/Text";

export default function LabelText() {
  return (
    <Text
      text={"Start Creating "}
      sx={{
        color: "rgba(0, 31, 69, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    />
  );
}
