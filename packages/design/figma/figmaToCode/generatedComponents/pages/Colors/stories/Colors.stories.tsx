//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ColorsComponent from "../Colors";

export default {
  title: "design/FigmaToCode/pages/Colors",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=397%3A88
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/fc39dc00-a47a-4124-96fa-32f83fcc1b56",
            },
          ]}
        />
        <ColorsComponent />
      </>
    );
  },
};
