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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/af20739c-8530-4f6b-8e81-b5669ae74d65",
            },
          ]}
        />
        <ExamplesComponent />
      </>
    );
  },
};
