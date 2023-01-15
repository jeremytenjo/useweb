//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import PageWithLibComponentComponent from "../PageWithLibComponent";

export default {
  title: "design/FigmaToCode/pages/PageWithLibComponent",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=438%3A486
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/36b0a3da-5889-4ffc-beeb-8e15eb85eba8",
            },
          ]}
        />
        <PageWithLibComponentComponent />
      </>
    );
  },
};
