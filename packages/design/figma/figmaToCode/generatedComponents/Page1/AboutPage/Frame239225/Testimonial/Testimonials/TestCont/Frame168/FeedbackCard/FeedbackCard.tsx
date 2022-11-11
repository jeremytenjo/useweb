import React from "react";
import Box from "@useweb/ui/Box";
import Text from "@useweb/ui/Text";

import NameCompany from "./NameCompany/NameCompany";

export default function FeedbackCard() {
  return (
    <Wrapper>
      <NameCompany />
      <OmnisTotamMolestiaeDelectusNemoAliasNesciuntHarumEtNobisDolorumExcepturiQuodVelSuntEstQuiAbNonDoloresRepellatRemImpeditDoloresUtEaRerumCumEumText />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id="FeedbackCard"
      sx={{
        display: "grid",
        width: "502px",
        height: "288px",
        color: "rgba(255, 255, 255, 1)",
        borderRadius: "10px",
        backgroundColor: "rgba(255, 255, 255, 1)",
        gridAutoFlow: "row",
        gridGap: "24px",
        paddingLeft: "40px",
        paddingRight: "40px",
        paddingTop: "40px",
        paddingBottom: "40px",
      }}
    >
      {children}
    </Box>
  );
};

const OmnisTotamMolestiaeDelectusNemoAliasNesciuntHarumEtNobisDolorumExcepturiQuodVelSuntEstQuiAbNonDoloresRepellatRemImpeditDoloresUtEaRerumCumEumText =
  () => {
    return (
      <Text
        text={
          "Omnis totam molestiae delectus nemo alias nesciunt harum et. Nobis dolorum excepturi quod vel. Sunt est qui ab non dolores repellat rem impedit dolores. Ut ea rerum cum eum."
        }
        sx={{
          color: "rgba(32, 32, 32, 1)",
          fontWeight: 400,
          fontSize: 16,
          textAlign: "TOP",
          fontFamily: "Poppins",
          lineHeight: "26px",
        }}
      />
    );
  };
