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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a8298181-a88d-4e20-a6fa-f589fb503d22",
            },
          ]}
        />
        <ThemeComponent />
      </>
    );
  },
};
