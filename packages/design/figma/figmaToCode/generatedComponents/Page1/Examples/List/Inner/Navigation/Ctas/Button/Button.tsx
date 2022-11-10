import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function Button() {
  return (
    <Wrapper>
      <Label />
      <LabelText />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="Button"
      sx={{
        display: "grid",
        width: "141px",
        height: "45px",
        color: "rgba(154, 252, 205, 1)",
        borderRadius: "20px",
        backgroundColor: "rgba(154, 252, 205, 1)",
        gridAutoFlow: "column",
        gridGap: "10px",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "20px",
        paddingRight: "20px",
        paddingTop: "13px",
        paddingBottom: "13px",
      }}
    >
      {children}
    </Box>
  );
};

const Label = () => {
  return (
    <Box
      data-id="Label"
      sx={{
        color: "rgba(0, 31, 69, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    >
      Label
    </Box>
  );
};
function LabelText() {
  return (
    <Text
      text={"Start Creating "}
      sx={{
        color: "rgba(0, 31, 69, 1)",
        fontWeight: 500,
        fontSize: 16,
        textAlign: "TOP",
        fontFamily: "Roboto",
        lineHeight: "18.75px",
      }}
    />
  );
}
