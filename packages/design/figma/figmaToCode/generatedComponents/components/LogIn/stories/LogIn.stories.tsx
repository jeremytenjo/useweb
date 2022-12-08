//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import LogInComponent from "../LogIn";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const LogIn = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/be5607b0-ae9e-4f87-8c0a-2db7863e7a05",
            },
          ]}
        />
        <LogInComponent />
      </>
    );
  },
};
