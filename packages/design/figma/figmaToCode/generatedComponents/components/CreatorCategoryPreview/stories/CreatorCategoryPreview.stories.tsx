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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1320f65d-0ad4-4a97-924e-518adadc7400",
            },
          ]}
        />
        <CreatorCategoryPreviewComponent />
      </>
    );
  },
};
