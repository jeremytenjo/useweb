//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CreatorThumbComponent from "../CreatorThumb";

export default {
  title: "design/FigmaToCode/lib/components/CreatorThumb",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=515%3A365
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5fe22602-f21d-49d3-a276-c75e580ebcfc",
            },
          ]}
        />
        <CreatorThumbComponent />
      </>
    );
  },
};
