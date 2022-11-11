import React from "react";
import Box from "@useweb/ui/Box";
import UsewebText from "@useweb/ui/Text";

import Group2061 from "./Group2061/Group2061";

export default function WhyLearrnExplainerCards() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
      <Group2061 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="WhyLearrnExplainerCards"
      sx={{
        display: "grid",
        width: "1441px",
        height: "744px",
        color: "rgba(245, 245, 245, 1)",
        backgroundColor: "rgba(245, 245, 245, 1)",
      }}
    >
      {children}
    </Box>
  );
};

const WhatTheySayAboutText = () => {
  return (
    <UsewebText
      text={"Why learn with our courses?"}
      sx={{
        color: "rgba(0, 31, 69, 1)",
        fontWeight: 700,
        fontSize: 38,
        textAlign: "TOP",
        fontFamily: "Poppins",
        lineHeight: "64px",
      }}
    />
  );
};
