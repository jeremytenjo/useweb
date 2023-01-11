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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/0988df00-3c74-4951-9b8c-8127954a5f30",
            },
          ]}
        />
        <CreatorCategoryPreviewComponent />
      </>
    );
  },
};
