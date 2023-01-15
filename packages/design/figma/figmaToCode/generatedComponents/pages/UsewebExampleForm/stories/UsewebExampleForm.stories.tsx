//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import UsewebExampleFormComponent from "../UsewebExampleForm";

export default {
  title: "design/FigmaToCode/pages/UsewebExampleForm",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=536%3A441
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/4dd4de88-b615-4eef-8826-5753522283ea",
            },
          ]}
        />
        <UsewebExampleFormComponent />
      </>
    );
  },
};
