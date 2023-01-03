//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import DropdownComponent from "../Dropdown";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const Dropdown = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/abacd279-fed2-4edf-b1be-d2d7a1e394e7",
            },
          ]}
        />
        <DropdownComponent />
      </>
    );
  },
};
