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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f32b661f-4a57-4f8f-a627-a361820e4026",
            },
          ]}
        />
        <CreatorThumbComponent />
      </>
    );
  },
};
