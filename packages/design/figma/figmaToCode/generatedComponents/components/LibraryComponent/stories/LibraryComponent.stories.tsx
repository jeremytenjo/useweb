//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import LibraryComponentComponent from "../LibraryComponent";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const LibraryComponent = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f4e9ff63-3c90-4b8d-8278-63a305461eff",
            },
          ]}
        />
        <LibraryComponentComponent />
      </>
    );
  },
};
