//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import AboutPageComponent from "../AboutPage";

export default {
  title: "design/FigmaToCode/pages/AboutPage",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=184%3A84
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/3a7b0c56-d598-4574-a594-f27c33bfb3d6",
            },
          ]}
        />
        <AboutPageComponent />
      </>
    );
  },
};
