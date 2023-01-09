//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import UsewebComponentsComponent from "../UsewebComponents";

export default {
  title: "design/FigmaToCode/pages/UsewebComponents",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=536%3A337
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/87e320da-d470-432b-b87e-6309cd20c1ec",
            },
          ]}
        />
        <UsewebComponentsComponent />
      </>
    );
  },
};
