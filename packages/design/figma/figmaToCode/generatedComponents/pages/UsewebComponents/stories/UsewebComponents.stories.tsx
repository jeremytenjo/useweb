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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/3ff6f385-9c19-4b9c-bf7f-bdde01892df2",
            },
          ]}
        />
        <UsewebComponentsComponent />
      </>
    );
  },
};
