import React from "react";
import Text from "@useweb/ui/Text";

export default function WidgetByFirstClassFeedbackText() {
  return (
    <Text
      text={"Widget by First Class Feedback"}
      sx={{
        display: "grid",
        fontWeight: 400,
        fontSize: 10,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "16.25px",
      }}
    />
  );
}
