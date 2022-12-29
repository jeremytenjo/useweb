//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import UsewebExampleFormComponent from "../UsewebExampleForm";

export default {
  title: "design/FigmaToCode/pages",
};

export const UsewebExampleForm = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a7f2cff1-90ef-4f34-b36e-709782cea3a9",
            },
          ]}
        />
        <UsewebExampleFormComponent />
      </>
    );
  },
};
