import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function Center() {
  return (
    <Wrapper>
      <IconIdeaIcon
        sx={{ width: "28px", height: "46.58px" }}
        viewBox="0 0 28 46.577392578125"
      />
      <Title />
      <TitleText />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Center"
      sx={{
        display: "grid",
        width: "29px",
        height: "70px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "8px",
      }}
    >
      {children}
    </Box>
  );
};

const IconIdeaIcon = () => {
  return (
    <Box data-id="IconIdeaIcon" sx={{ width: "28px", height: "46.58px" }}>
      IconIdeaIcon
    </Box>
  );
};
const Title = () => {
  return (
    <Box
      data-id="Title"
      sx={{
        color: "rgba(74, 85, 104, 1)",
        fontWeight: 600,
        fontSize: 14,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "14px",
      }}
    >
      Title
    </Box>
  );
};
function TitleText() {
  return (
    <Text
      text={"Idea"}
      sx={{
        color: "rgba(74, 85, 104, 1)",
        fontWeight: 600,
        fontSize: 14,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "14px",
      }}
    />
  );
}
