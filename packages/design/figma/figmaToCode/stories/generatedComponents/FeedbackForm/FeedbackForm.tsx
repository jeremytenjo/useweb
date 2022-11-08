import React from "react";
import Box from "@useweb/ui/Box";

export default function FeedbackForm() {
  return <Wrapper>children go herea</Wrapper>;
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="FeedbackForm"
      sx={{
        display: "grid",
        borderRadius: "16px",
        paddingLeft: "16px",
        paddingRight: "16px",
        backdropFilter: "blur(2px)",
      }}
    >
      {children}
    </Box>
  );
};
