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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5f906474-b800-4e9c-aa62-b7c0b4abdd90",
            },
          ]}
        />
        <UsewebComponentsComponent />
      </>
    );
  },
};
