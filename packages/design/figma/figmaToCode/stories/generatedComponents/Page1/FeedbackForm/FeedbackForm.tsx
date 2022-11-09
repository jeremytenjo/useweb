import React from "react";
import Box from "@useweb/ui/Box";

import Header from "./Header/Header";
import Labels from "./Labels/Labels";
import Footer from "./Footer/Footer";

export default function FeedbackForm() {
  return (
    <Wrapper>
      <Header viewBox="0 0 285.622802734375px 56px" />
      <Labels viewBox="0 0 285.622802734375px 111px" />
      <Footer viewBox="0 0 285.622802734375px 31px" />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="FeedbackForm"
      sx={{
        display: "grid",
        width: "317.62px",
        height: "203px",
        borderRadius: "16px",
        backgroundColor: "rgba(243, 243, 243, 0.9)",
        gridAutoFlow: "row",
        gridGap: "2px",
        paddingLeft: "16px",
        paddingRight: "16px",
        backdropFilter: "blur(2px)",
      }}
    >
      {children}
    </Box>
  );
};
