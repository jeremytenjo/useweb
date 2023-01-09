//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import LogInComponent from "../LogIn";

export default {
  title: "design/FigmaToCode/lib/components/LogIn",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=399%3A5724
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/15356c57-e5b7-4b5c-ba1a-755f591aa12d",
            },
          ]}
        />
        <LogInComponent />
      </>
    );
  },
};
