import React from "react";
import Box from "@useweb/ui/Box";

import FeedbackForm from "./FeedbackForm/FeedbackForm";
import ReactangleLinerarGradient from "./ReactangleLinerarGradient/ReactangleLinerarGradient";

export default function Examples() {
  return (
    <Wrapper>
      <FeedbackForm />
      <ReactangleLinerarGradient />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Examples"
      sx={{
        display: "grid",
        width: "318px",
        height: "366px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "20px",
      }}
    >
      {children}
    </Box>
  );
};
