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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d2e4bda9-665e-486f-9fdc-af01db71e345",
            },
          ]}
        />
        <LogInComponent />
      </>
    );
  },
};
