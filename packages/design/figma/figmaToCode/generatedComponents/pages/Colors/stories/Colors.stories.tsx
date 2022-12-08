//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ColorsComponent from "../Colors";

export default {
  title: "design/FigmaToCode/pages",
};

export const Colors = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5bc0c94b-ec87-4b07-ba9c-a3c0c865136f",
            },
          ]}
        />
        <ColorsComponent />
      </>
    );
  },
};
