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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8dd49c53-8e28-495a-96b7-1556f8c68490",
            },
          ]}
        />
        <UsewebComponentsComponent />
      </>
    );
  },
};
