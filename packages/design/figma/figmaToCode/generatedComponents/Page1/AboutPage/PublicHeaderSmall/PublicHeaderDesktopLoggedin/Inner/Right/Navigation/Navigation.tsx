import React from "react";
import Box from "@useweb/ui/Box";
import Text from "@useweb/ui/Text";

export default function Navigation() {
  return (
    <Wrapper>
      <HomeText />
      <PagesText />
      <Home68Text />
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
        width: "424px",
        height: "24px",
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
        fontFamily: "Poppins",
        lineHeight: "24px",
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
        fontFamily: "Poppins",
        lineHeight: "24px",
      }}
    />
  );
};

const Home68Text = () => {
  return (
    <Text
      text={"Student Games"}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Poppins",
        lineHeight: "24px",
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
        fontFamily: "Poppins",
        lineHeight: "24px",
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
        fontFamily: "Poppins",
        lineHeight: "24px",
      }}
    />
  );
};
