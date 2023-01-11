//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ComponentWithVariationsComponent from "../ComponentWithVariations";

export default {
  title: "design/FigmaToCode/lib/components/ComponentWithVariations",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=525%3A340
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/42b66109-6a94-43d8-b376-ae2eb90c7af1",
            },
          ]}
        />
        <ComponentWithVariationsComponent />
      </>
    );
  },
};
