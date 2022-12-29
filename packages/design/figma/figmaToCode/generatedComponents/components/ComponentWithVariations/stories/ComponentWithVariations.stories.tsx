//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ComponentWithVariationsComponent from "../ComponentWithVariations";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const ComponentWithVariations = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/40120af8-b446-4e71-a04c-1b82aa2a2051",
            },
          ]}
        />
        <ComponentWithVariationsComponent />
      </>
    );
  },
};
