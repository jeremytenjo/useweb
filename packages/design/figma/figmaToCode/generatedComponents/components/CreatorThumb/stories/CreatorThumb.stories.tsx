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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f275a626-3e32-4184-bd38-9ed7e204b086",
            },
          ]}
        />
        <CreatorThumbComponent />
      </>
    );
  },
};
