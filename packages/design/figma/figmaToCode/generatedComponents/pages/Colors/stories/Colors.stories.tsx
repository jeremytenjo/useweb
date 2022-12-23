//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ColorsComponent from "../Colors";

export default {
  title: "design/FigmaToCode/pages",
};

export const Colors = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5a477e55-0708-44c2-a403-7e159c5b8f4e",
            },
          ]}
        />
        <ColorsComponent />
      </>
    );
  },
};
