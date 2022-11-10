import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function Center() {
  return (
    <Wrapper>
      <IconOtherIcon
        sx={{ width: "35px", height: "7px", color: "rgba(45, 55, 72, 1)" }}
        viewBox="0 0 35 7"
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
        width: "36px",
        height: "70px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "27px",
        justifyContent: "space-between",
        alignItems: "start",
        paddingTop: "20px",
      }}
    >
      {children}
    </Box>
  );
};

const IconOtherIcon = () => {
  return (
    <Box
      data-id="IconOtherIcon"
      sx={{ width: "35px", height: "7px", color: "rgba(45, 55, 72, 1)" }}
    >
      IconOtherIcon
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
      text={"Other"}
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
