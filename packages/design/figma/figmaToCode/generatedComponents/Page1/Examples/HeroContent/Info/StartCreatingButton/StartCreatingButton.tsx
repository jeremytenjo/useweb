import React from "react";
import Box from "@useweb/ui/Box";

import Text from "@useweb/ui/Text";

export default function StartCreatingButton() {
  return (
    <Wrapper>
      <Button />
      <ButtonText />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="StartCreatingButton"
      sx={{
        display: "grid",
        width: "273px",
        height: "44px",
        color: "rgba(154, 252, 205, 1)",
        borderRadius: "6.409999847412109px",
        backgroundColor: "rgba(154, 252, 205, 1)",
        gridAutoFlow: "column",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "25px",
        paddingRight: "25px",
        paddingTop: "10px",
        paddingBottom: "10px",
      }}
    >
      {children}
    </Box>
  );
};

const Button = () => {
  return (
    <Box
      data-id="Button"
      sx={{
        color: "rgba(0, 31, 69, 1)",
        fontWeight: 500,
        fontSize: 15,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "24px",
      }}
    >
      Button
    </Box>
  );
};
function ButtonText() {
  return (
    <Text
      text={"Start Creating"}
      sx={{
        color: "rgba(0, 31, 69, 1)",
        fontWeight: 500,
        fontSize: 15,
        textAlign: "CENTER",
        fontFamily: "Roboto",
        lineHeight: "24px",
      }}
    />
  );
}
