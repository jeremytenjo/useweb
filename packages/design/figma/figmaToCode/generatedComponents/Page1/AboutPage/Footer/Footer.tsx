import React from "react";
import Box from "@useweb/ui/Box";
import Text from "@useweb/ui/Text";

import Links from "./Links/Links";
import BrickBackground from "./BrickBackground/BrickBackground";
import Frame239229 from "./Frame239229/Frame239229";

export default function Footer() {
  return (
    <Wrapper>
      <Links />
      <BrickBackground />
      <SplitBrickAcademyAllRightsReservedText />
      <Frame239229 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Footer"
      sx={{
        display: "grid",
        width: "1441px",
        height: "495px",
        background:
          "linear-gradient(0deg, rgba(0, 51, 98, 1) 0%, rgba(0, 47, 118, 1) 100%)",
        borderRadius: "42px",
        backgroundColor: "rgba(0, 0, 0, 0)",
      }}
    >
      {children}
    </Box>
  );
};

const SplitBrickAcademyAllRightsReservedText = () => {
  return (
    <Text
      text={"@ 2022 SplitBrick Academy . All rights reserved."}
      sx={{
        color: "rgba(255, 255, 255, 1)",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "TOP",
        fontFamily: "Poppins",
        lineHeight: "21px",
      }}
    />
  );
};
