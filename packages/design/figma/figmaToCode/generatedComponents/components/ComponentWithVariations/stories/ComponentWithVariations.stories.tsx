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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b6a535ee-73ec-4757-a04d-61d47a14d507",
            },
          ]}
        />
        <ComponentWithVariationsComponent />
      </>
    );
  },
};
