//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ExamplesComponent from "../Examples";

export default {
  title: "design/FigmaToCode/pages/Examples",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=150%3A169
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/dc63e6a8-5261-44ff-9f8b-8e6ec4909175",
            },
          ]}
        />
        <ExamplesComponent />
      </>
    );
  },
};
