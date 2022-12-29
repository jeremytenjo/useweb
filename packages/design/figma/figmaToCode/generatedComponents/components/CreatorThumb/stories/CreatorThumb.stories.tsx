//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CreatorThumbComponent from "../CreatorThumb";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const CreatorThumb = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d8d9c529-d8e1-4a45-ad04-f20f744c0e32",
            },
          ]}
        />
        <CreatorThumbComponent />
      </>
    );
  },
};
