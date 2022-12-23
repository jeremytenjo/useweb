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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a998b526-38eb-4121-abef-2f1a81c2f8ab",
            },
          ]}
        />
        <DashboardSettingsPlansPricingPageMobileComponent />
      </>
    );
  },
};
