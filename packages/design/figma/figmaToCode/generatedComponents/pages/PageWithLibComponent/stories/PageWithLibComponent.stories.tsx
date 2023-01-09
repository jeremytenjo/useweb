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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/6397ff15-1c78-4d84-982c-e99db88296fe",
            },
          ]}
        />
        <PageWithLibComponentComponent />
      </>
    );
  },
};
