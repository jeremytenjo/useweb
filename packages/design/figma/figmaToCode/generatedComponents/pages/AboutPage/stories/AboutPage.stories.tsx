//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import AboutPageComponent from "../AboutPage";

export default {
  title: "design/FigmaToCode/pages",
};

export const AboutPage = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d591aece-44e8-42f1-999c-0d1f42f74c36",
            },
          ]}
        />
        <AboutPageComponent />
      </>
    );
  },
};
