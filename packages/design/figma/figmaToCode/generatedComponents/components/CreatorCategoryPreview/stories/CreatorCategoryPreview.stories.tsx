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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/7e244521-af2d-4e13-84a4-47c1f63fc4c8",
            },
          ]}
        />
        <CreatorCategoryPreviewComponent />
      </>
    );
  },
};
