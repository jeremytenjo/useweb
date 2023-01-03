//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import MenuComponent from "../Menu";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const Menu = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/90daa2a5-86b5-4f4f-94ca-a7aa3b33f3e8",
            },
          ]}
        />
        <MenuComponent />
      </>
    );
  },
};
