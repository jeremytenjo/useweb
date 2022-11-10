import React from "react";
import Text from "@useweb/ui/Text";

export default function WhatSOnYourMindText() {
  return (
    <Text
      text={"What's on your mind?"}
      sx={{
        color: "rgba(26, 32, 44, 1)",
        fontWeight: 700,
        fontSize: 20,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "20px",
      }}
    />
  );
}
