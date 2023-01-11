//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import MenuComponent from "../Menu";

export default {
  title: "design/FigmaToCode/lib/components/Menu",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=399%3A2889
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5dd9e7cb-471d-423f-a449-11c3573e89d2",
            },
          ]}
        />
        <MenuComponent />
      </>
    );
  },
};
