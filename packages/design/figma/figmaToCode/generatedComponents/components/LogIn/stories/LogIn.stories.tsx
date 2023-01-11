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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5e98829c-8f37-4d48-8591-a83cc38efece",
            },
          ]}
        />
        <LogInComponent />
      </>
    );
  },
};
