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
              url: "",
            },
          ]}
        />
        <AboutPageComponent />
      </>
    );
  },
};
