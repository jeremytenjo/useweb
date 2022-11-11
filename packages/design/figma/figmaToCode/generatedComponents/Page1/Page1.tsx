import React from "react";
import Box from "@useweb/ui/Box";

import Examples from "./Examples/Examples";
import AboutPage from "./AboutPage/AboutPage";
import DashboardSettingsPlansPricingPageMobile from "./DashboardSettingsPlansPricingPageMobile/DashboardSettingsPlansPricingPageMobile";

export default function Page1() {
  return (
    <Wrapper>
      <Examples />
      <AboutPage />
      <DashboardSettingsPlansPricingPageMobile />
      <Rectangle731 />
    </Wrapper>
  );
}

const Wrapper = ({ children }) => {
  return (
    <Box data-id="Page1" sx={{ backgroundColor: "rgba(245, 245, 245, 1)" }}>
      {children}
    </Box>
  );
};

const Rectangle731 = () => {
  return (
    <Box
      data-id="Rectangle731"
      sx={{ width: "9px", height: "13px", color: "rgba(217, 217, 217, 1)" }}
    >
      Rectangle731
    </Box>
  );
};
