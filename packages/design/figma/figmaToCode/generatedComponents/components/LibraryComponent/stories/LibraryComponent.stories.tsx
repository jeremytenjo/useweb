//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import LibraryComponentComponent from "../LibraryComponent";

export default {
  title: "design/FigmaToCode/lib/components/LibraryComponent",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=621%3A457
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/665e87c7-115d-4bad-8f6b-cbc1bcde6dd4",
            },
          ]}
        />
        <LibraryComponentComponent />
      </>
    );
  },
};
