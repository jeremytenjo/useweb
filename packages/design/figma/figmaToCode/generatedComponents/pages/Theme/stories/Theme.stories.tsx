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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/e885b55a-7f54-41b1-9558-568d7f9df8a6",
            },
          ]}
        />
        <ThemeComponent />
      </>
    );
  },
};
