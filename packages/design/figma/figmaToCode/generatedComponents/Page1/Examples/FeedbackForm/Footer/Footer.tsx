import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function Footer() {
  return (
    <Wrapper>
      <WidgetByFirstClassFeedback />
      <WidgetByFirstClassFeedbackText />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Footer"
      sx={{
        display: "grid",
        width: "286.62px",
        height: "31px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "4px",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "51px",
        paddingRight: "51px",
        paddingTop: "7px",
        paddingBottom: "7px",
      }}
    >
      {children}
    </Box>
  );
};

const WidgetByFirstClassFeedback = () => {
  return (
    <Box
      data-id="WidgetByFirstClassFeedback"
      sx={{
        color: "rgba(0, 0, 0, 1)",
        fontWeight: 400,
        fontSize: 10,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "16.25px",
      }}
    >
      WidgetByFirstClassFeedback
    </Box>
  );
};
function WidgetByFirstClassFeedbackText() {
  return (
    <Text
      text={"Widget by First Class Feedback"}
      sx={{
        color: "rgba(0, 0, 0, 1)",
        fontWeight: 400,
        fontSize: 10,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "16.25px",
      }}
    />
  );
}
