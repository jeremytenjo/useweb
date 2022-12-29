//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import DashboardSettingsPlansPricingPageMobileComponent from "../DashboardSettingsPlansPricingPageMobile";

export default {
  title: "design/FigmaToCode/pages",
};

export const DashboardSettingsPlansPricingPageMobile = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/709351fe-a8d8-4f10-ad31-5bff333c5adf",
            },
          ]}
        />
        <DashboardSettingsPlansPricingPageMobileComponent />
      </>
    );
  },
};
