import React from "react";
import Box from "@useweb/ui/Box";

import WidgetByFirstClassFeedback from "./WidgetByFirstClassFeedback/WidgetByFirstClassFeedback";

export default function Footer() {
  return (
    <Wrapper>
      <WidgetByFirstClassFeedback viewBox="0 0 139px 17px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Footer"
      sx={{
        display: "grid",
        width: "285.62px",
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
