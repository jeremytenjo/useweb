//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import DashboardSettingsPlansPricingPageMobileComponent from "../DashboardSettingsPlansPricingPageMobile";

export default {
  title: "design/FigmaToCode/pages/DashboardSettingsPlansPricingPageMobile",
};

export const Default = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=192%3A340
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f674ccaa-30bb-458d-9829-dd4917f9ac62",
            },
          ]}
        />
        <DashboardSettingsPlansPricingPageMobileComponent />
      </>
    );
  },
};
