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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/9057e809-b582-42a2-80bc-99654571544d",
            },
          ]}
        />
        <NotificationItemComponent />
      </>
    );
  },
};
