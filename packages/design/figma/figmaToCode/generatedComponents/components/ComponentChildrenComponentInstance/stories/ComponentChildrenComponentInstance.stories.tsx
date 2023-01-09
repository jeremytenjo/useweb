//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ComponentChildrenComponentInstanceComponent from "../ComponentChildrenComponentInstance";

export default {
  title: "design/FigmaToCode/lib/components/ComponentChildrenComponentInstance",
};

export const Default = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/60d3a7c4-fb77-42c9-b15d-361693371672",
            },
          ]}
        />
        <ComponentChildrenComponentInstanceComponent />
      </>
    );
  },
};
