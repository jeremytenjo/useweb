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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/85d419b4-f506-4c64-bb8a-0e7b5fcca012",
            },
          ]}
        />
        <UsewebExampleFormComponent />
      </>
    );
  },
};
