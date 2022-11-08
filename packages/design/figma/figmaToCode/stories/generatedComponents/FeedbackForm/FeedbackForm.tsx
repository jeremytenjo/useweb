import React from "react";
import Box from "@useweb/ui/Box";

export default function FeedbackForm() {
  return <Wrapper>children go here</Wrapper>;
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="FeedbackForm"
      sx={{
        display: "grid",
        borderRadius: "16px",
        backgroundColor: "rgba(1, 1, 1, 0.8999999761581421)",
        paddingLeft: "16px",
        paddingRight: "16px",
        backdropFilter: "blur(2px)",
      }}
    >
      {children}
    </Box>
  );
};
