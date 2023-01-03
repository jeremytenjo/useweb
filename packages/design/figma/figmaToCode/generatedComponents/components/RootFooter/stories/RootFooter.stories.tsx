//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import RootFooterComponent from "../RootFooter";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const RootFooter = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/ea098ea0-377f-4a5d-950c-ff475b38e9cb",
            },
          ]}
        />
        <RootFooterComponent />
      </>
    );
  },
};
