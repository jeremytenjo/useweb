import React from "react";
import MuiButton from "@useweb/ui/Button";
import UsewebText from "@useweb/ui/Text";

export default function Button() {
  return (
    <Wrapper>
      <Button0Text />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id="Button"
      sx={{
        display: "grid",
        width: "235.7px",
        height: "33px",
        color: "rgba(255, 187, 187, 1)",
        borderRadius: "6.409999847412109px",
        backgroundColor: "rgba(255, 187, 187, 1)",
        gridAutoFlow: "column",
        gridGap: "10px",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: "69px",
        paddingRight: "69px",
        paddingTop: "6px",
        paddingBottom: "6px",
      }}
      name="button"
    >
      {children}
    </MuiButton>
  );
};

const Button0Text = () => {
  return (
    <UsewebText
      text={"Cancel Plan"}
      sx={{
        color: "rgba(58, 0, 0, 1)",
        fontWeight: 500,
        fontSize: 12.0667142868042,
        textAlign: "CENTER",
        fontFamily: "Poppins",
        lineHeight: "20.78873062133789px",
      }}
    />
  );
};
