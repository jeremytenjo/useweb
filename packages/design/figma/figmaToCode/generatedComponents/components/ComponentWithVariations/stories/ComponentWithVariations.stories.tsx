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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f55639ab-14ab-4b02-a9b8-7781ba6fc935",
            },
          ]}
        />
        <ComponentWithVariationsComponent />
      </>
    );
  },
};
