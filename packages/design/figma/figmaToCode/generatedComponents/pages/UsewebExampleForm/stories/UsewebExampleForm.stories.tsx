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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b9d32e11-7c9a-45e2-8132-c176a2876d4c",
            },
          ]}
        />
        <UsewebExampleFormComponent />
      </>
    );
  },
};
