//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ExamplesComponent from "../Examples";

export default {
  title: "design/FigmaToCode/pages",
};

export const Examples = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a28ef372-f478-4f6f-841c-ed8b8e5326cf",
            },
          ]}
        />
        <ExamplesComponent />
      </>
    );
  },
};
