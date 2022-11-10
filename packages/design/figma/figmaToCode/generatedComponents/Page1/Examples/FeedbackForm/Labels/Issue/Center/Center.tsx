import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function Center() {
  return (
    <Wrapper>
      <IconIssueIcon
        sx={{
          width: "46.62px",
          height: "40.58px",
          color: "rgba(89, 21, 21, 1)",
        }}
        viewBox="0 0 46.622802734375 40.5751953125"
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
        width: "47.62px",
        height: "70px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "12px",
        justifyContent: "center",
      }}
    >
      {children}
    </Box>
  );
};

const IconIssueIcon = () => {
  return (
    <Box
      data-id="IconIssueIcon"
      sx={{ width: "46.62px", height: "40.58px", color: "rgba(89, 21, 21, 1)" }}
    >
      IconIssueIcon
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
      text={"Issue"}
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
