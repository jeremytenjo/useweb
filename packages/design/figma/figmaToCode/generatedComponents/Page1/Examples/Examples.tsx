import React from "react";
import Box from "@useweb/ui/Box";

import FeedbackForm from "./FeedbackForm/FeedbackForm";
import List from "./List/List";
import HeroContent from "./HeroContent/HeroContent";
import Rectanges from "./Rectanges/Rectanges";

export default function Examples() {
  return (
    <Wrapper>
      <FeedbackForm />
      <List />
      <HeroContent />
      <Rectanges />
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
        height: "940.5px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "20px",
      }}
    >
      {children}
    </Box>
  );
};

const hll = () => "hollla";
