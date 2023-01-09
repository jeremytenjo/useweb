//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CreatorDeliverYoutubeVideoLinkComponent from "../CreatorDeliverYoutubeVideoLink";

export default {
  title: "design/FigmaToCode/lib/components/CreatorDeliverYoutubeVideoLink",
};

export const Default = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b9cb2da4-499e-495c-809d-cd0daba0827d",
            },
          ]}
        />
        <CreatorDeliverYoutubeVideoLinkComponent />
      </>
    );
  },
};
