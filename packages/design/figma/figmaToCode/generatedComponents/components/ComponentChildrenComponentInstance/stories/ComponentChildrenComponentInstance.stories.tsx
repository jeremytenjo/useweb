//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ComponentChildrenComponentInstanceComponent from "../ComponentChildrenComponentInstance";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const ComponentChildrenComponentInstance = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/3f56cf85-fd9d-4b44-ac41-8c7c021530bd",
            },
          ]}
        />
        <ComponentChildrenComponentInstanceComponent />
      </>
    );
  },
};
