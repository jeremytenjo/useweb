//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import UserViewToggleComponent from "../UserViewToggle";

export default {
  title: "design/FigmaToCode/lib/components/UserViewToggle",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=656%3A241
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/4e5f6d84-d6c6-4da7-9105-aeb17bcb731c",
            },
          ]}
        />
        <UserViewToggleComponent />
      </>
    );
  },
};
