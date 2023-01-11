//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import NotificationItemComponent from "../NotificationItem";

export default {
  title: "design/FigmaToCode/lib/components/NotificationItem",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=701%3A250
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/3fc974f4-daec-4c29-9bb5-18ea435e0597",
            },
          ]}
        />
        <NotificationItemComponent />
      </>
    );
  },
};
