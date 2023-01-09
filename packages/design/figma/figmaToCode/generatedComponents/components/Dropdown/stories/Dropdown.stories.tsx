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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/053984c8-be0d-48b9-b32b-84e909de0c6a",
            },
          ]}
        />
        <DropdownComponent />
      </>
    );
  },
};
