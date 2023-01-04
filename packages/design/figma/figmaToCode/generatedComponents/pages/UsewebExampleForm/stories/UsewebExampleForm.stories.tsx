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
              url: "",
            },
          ]}
        />
        <UsewebExampleFormComponent />
      </>
    );
  },
};
