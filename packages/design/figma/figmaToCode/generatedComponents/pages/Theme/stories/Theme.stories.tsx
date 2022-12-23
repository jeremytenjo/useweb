//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ThemeComponent from "../Theme";

export default {
  title: "design/FigmaToCode/pages",
};

export const Theme = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/55518094-9335-4520-ab4e-6f9588f7d72c",
            },
          ]}
        />
        <ThemeComponent />
      </>
    );
  },
};
