import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function Navigation() {
  return (
    <Wrapper>
      <Home />
      <HomeText />
      <Pages />
      <PagesText />
      <Stude />
      <StudeText />
      <Landings />
      <LandingsText />
      <Docs />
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

const Home = () => {
  return (
    <Box
      data-id="Home"
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    >
      Home
    </Box>
  );
};
function HomeText() {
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
}

const Pages = () => {
  return (
    <Box
      data-id="Pages"
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    >
      Pages
    </Box>
  );
};
function PagesText() {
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
}

const Stude = () => {
  return (
    <Box
      data-id="Stude"
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    >
      Stude
    </Box>
  );
};
function StudeText() {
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
}

const Landings = () => {
  return (
    <Box
      data-id="Landings"
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    >
      Landings
    </Box>
  );
};
function LandingsText() {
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
}

const Docs = () => {
  return (
    <Box
      data-id="Docs"
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    >
      Docs
    </Box>
  );
};
function DocsText() {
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
}
