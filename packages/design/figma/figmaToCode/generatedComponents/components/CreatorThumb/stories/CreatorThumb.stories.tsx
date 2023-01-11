//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CreatorThumbComponent from "../CreatorThumb";

export default {
  title: "design/FigmaToCode/lib/components/CreatorThumb",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=515%3A365
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/4dcabb64-8718-44db-b91c-1cbc1ae59852",
            },
          ]}
        />
        <CreatorThumbComponent />
      </>
    );
  },
};
