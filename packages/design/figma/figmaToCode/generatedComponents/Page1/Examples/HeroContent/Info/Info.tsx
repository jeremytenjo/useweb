import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";
import StartCreatingButton from "./StartCreatingButton/StartCreatingButton";

export default function Info() {
  return (
    <Wrapper>
      <Title />
      <TitleText />
      <Description />
      <DescriptionText />
      <StartCreatingButton />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Info"
      sx={{
        display: "grid",
        width: "504px",
        height: "325px",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "row",
        gridGap: "32px",
      }}
    >
      {children}
    </Box>
  );
};

const Title = () => {
  return (
    <Box
      data-id="Title"
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 100,
        fontSize: 60,
        textAlign: "TOP",
        fontFamily: "Inter",
        lineHeight: "68px",
      }}
    >
      Title
    </Box>
  );
};
function TitleText() {
  return (
    <Text
      text={"Learn to CreateRoblox games"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 100,
        fontSize: 60,
        textAlign: "TOP",
        fontFamily: "Inter",
        lineHeight: "68px",
      }}
    />
  );
}

const Description = () => {
  return (
    <Box
      data-id="Description"
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 400,
        fontSize: 20,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "27.200000762939453px",
      }}
    >
      Description
    </Box>
  );
};
function DescriptionText() {
  return (
    <Text
      text={
        "Start your game design journey with interactive and engaging courses. Taught by developers, for developers "
      }
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 400,
        fontSize: 20,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "27.200000762939453px",
      }}
    />
  );
}
