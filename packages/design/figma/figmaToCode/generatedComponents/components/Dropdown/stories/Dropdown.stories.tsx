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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/79633785-7675-40f4-b68c-de5dfa1b178e",
            },
          ]}
        />
        <DropdownComponent />
      </>
    );
  },
};
