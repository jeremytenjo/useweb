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
              url: "",
            },
          ]}
        />
        <LibraryComponentComponent />
      </>
    );
  },
};
