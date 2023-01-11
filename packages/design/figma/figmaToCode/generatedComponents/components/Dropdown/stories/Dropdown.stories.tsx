//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import DropdownComponent from "../Dropdown";

export default {
  title: "design/FigmaToCode/lib/components/Dropdown",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=408%3A340
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/244b0f42-3466-407b-a249-d99ed44a2c6d",
            },
          ]}
        />
        <DropdownComponent />
      </>
    );
  },
};
