import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function Navigation() {
  return (
    <Wrapper>
      <HomeText />
      <PagesText />
      <StudeText />
      <LandingsText />
      <DocsText />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Navigation"
      sx={{
        display: "grid",
        width: "387px",
        height: "19px",
        color: "rgba(255, 255, 255, 1)",
        backgroundColor: "rgba(0, 0, 0, 0)",
        gridAutoFlow: "column",
        gridGap: "20px",
        justifyContent: "center",
        alignItems: "end",
      }}
    >
      {children}
    </Box>
  );
};

const HomeText = () => {
  return (
    <Text
      text={"Home"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    />
  );
};

const PagesText = () => {
  return (
    <Text
      text={"About"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    />
  );
};

const StudeText = () => {
  return (
    <Text
      text={"Student Games"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    />
  );
};

const LandingsText = () => {
  return (
    <Text
      text={"Pricing"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    />
  );
};

const DocsText = () => {
  return (
    <Text
      text={"Support"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    />
  );
};
