//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import UsewebComponentsComponent from "../UsewebComponents";

export default {
  title: "design/FigmaToCode/pages",
};

export const UsewebComponents = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/2520d9bc-9570-450c-8883-c7c6a5ad46ee",
            },
          ]}
        />
        <UsewebComponentsComponent />
      </>
    );
  },
};
