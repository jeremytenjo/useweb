//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CreatorCategoryPreviewComponent from "../CreatorCategoryPreview";

export default {
  title: "design/FigmaToCode/lib/components/CreatorCategoryPreview",
};

export const Default = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=515%3A304
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d92f8c4b-6a62-4172-a79c-ad8ea249f8e5",
            },
          ]}
        />
        <CreatorCategoryPreviewComponent />
      </>
    );
  },
};
