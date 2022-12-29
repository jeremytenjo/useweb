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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/6b83c8f5-376b-46a1-a966-28e751f4a831",
            },
          ]}
        />
        <MenuComponent />
      </>
    );
  },
};
