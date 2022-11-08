import React from "react";
import Text from "@useweb/ui/Text";

export default function FirstClassFeedbackText() {
  return (
    <Text
      text={"First Class Feedback"}
      sx={{
        display: "grid",
        width: "93px",
        height: "17px",
        fontWeight: 400,
        fontSize: 10,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeightPx: "16.25px",
      }}
    />
  );
}
