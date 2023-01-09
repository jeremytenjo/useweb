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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/07108b66-2d94-454d-a94e-52d0eb96cfaa",
            },
          ]}
        />
        <ExamplesComponent />
      </>
    );
  },
};
