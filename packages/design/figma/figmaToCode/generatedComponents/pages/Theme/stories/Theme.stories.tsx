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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/0cb1aae6-d655-4f0f-814e-e2ddcf4fe003",
            },
          ]}
        />
        <ThemeComponent />
      </>
    );
  },
};
