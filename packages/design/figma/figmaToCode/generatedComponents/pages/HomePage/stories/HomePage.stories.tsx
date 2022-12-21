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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/4c0d41fc-1074-4243-b747-39bf2c4e70a8",
            },
          ]}
        />
        <HomePageComponent />
      </>
    );
  },
};
