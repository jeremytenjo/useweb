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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a0f8b39e-74d8-4458-8d5f-410c704bb211",
            },
          ]}
        />
        <MenuComponent />
      </>
    );
  },
};
