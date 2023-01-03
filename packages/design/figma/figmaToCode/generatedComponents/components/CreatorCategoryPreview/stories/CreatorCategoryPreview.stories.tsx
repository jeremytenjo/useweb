//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CreatorCategoryPreviewComponent from "../CreatorCategoryPreview";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const CreatorCategoryPreview = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/408bcbc0-e1d8-4b49-8ed2-50feed21eb24",
            },
          ]}
        />
        <CreatorCategoryPreviewComponent />
      </>
    );
  },
};
