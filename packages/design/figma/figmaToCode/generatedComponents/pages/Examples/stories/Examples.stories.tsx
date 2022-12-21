//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ExamplesComponent from "../Examples";

export default {
  title: "design/FigmaToCode/pages",
};

export const Examples = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d56d3a72-cd16-453d-86ce-481d6e40047d",
            },
          ]}
        />
        <ExamplesComponent />
      </>
    );
  },
};
