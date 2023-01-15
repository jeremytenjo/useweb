//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ThemeComponent from "../Theme";

export default {
  title: "design/FigmaToCode/pages/Theme",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=465%3A271
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a3cda0dc-7c8a-4ffd-a5e5-769a4c83a1b8",
            },
          ]}
        />
        <ThemeComponent />
      </>
    );
  },
};
