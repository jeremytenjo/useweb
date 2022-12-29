//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CreatorDeliverYoutubeVideoLinkComponent from "../CreatorDeliverYoutubeVideoLink";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const CreatorDeliverYoutubeVideoLink = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/03493089-1c88-4861-86af-71f4b5e56472",
            },
          ]}
        />
        <CreatorDeliverYoutubeVideoLinkComponent />
      </>
    );
  },
};
