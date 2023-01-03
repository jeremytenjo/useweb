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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1f34a231-0780-46ff-a04d-0f8a040b4fdc",
            },
          ]}
        />
        <LogInComponent />
      </>
    );
  },
};
