import React from "react";
import Box from "@useweb/ui/Box";

import FeedbackForm from "./FeedbackForm/FeedbackForm";
import PublicHeaderDesktop from "./PublicHeaderDesktop/PublicHeaderDesktop";
import ReactangleLinerarGradient from "./ReactangleLinerarGradient/ReactangleLinerarGradient";
import ReactangleImage from "./ReactangleImage/ReactangleImage";

export default function Examples() {
  return (
    <Wrapper>
      <FeedbackForm />
      <PublicHeaderDesktop />
      <ReactangleLinerarGradient />
      <ReactangleImage />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Examples"
      sx={{
        display: "grid",
        width: "1440px",
        height: "639px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "20px",
      }}
    >
      {children}
    </Box>
  );
};
