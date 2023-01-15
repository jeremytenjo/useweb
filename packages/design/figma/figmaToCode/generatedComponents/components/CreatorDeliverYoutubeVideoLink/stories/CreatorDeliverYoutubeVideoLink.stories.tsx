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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=499%3A296
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c99098fb-9247-40d7-be2a-98df071822e9",
            },
          ]}
        />
        <CreatorDeliverYoutubeVideoLinkComponent />
      </>
    );
  },
};
