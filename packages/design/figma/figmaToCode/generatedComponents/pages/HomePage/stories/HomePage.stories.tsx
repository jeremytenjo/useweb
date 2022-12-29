//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import HomePageComponent from "../HomePage";

export default {
  title: "design/FigmaToCode/pages",
};

export const HomePage = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/e5e29871-7d7d-42bd-be21-3b15b14782f9",
            },
          ]}
        />
        <HomePageComponent />
      </>
    );
  },
};
