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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d019b3e9-a5e0-4fb5-bd78-4f1b6b7bf6c9",
            },
          ]}
        />
        <AboutPageComponent />
      </>
    );
  },
};
