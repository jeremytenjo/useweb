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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b3a8d20a-1ad9-4367-8131-3c609ea61551",
            },
          ]}
        />
        <HomePageComponent />
      </>
    );
  },
};
