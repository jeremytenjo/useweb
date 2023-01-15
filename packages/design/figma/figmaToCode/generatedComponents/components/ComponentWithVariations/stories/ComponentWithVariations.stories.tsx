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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/e2f5ac70-3c40-4e20-a307-9861ee33a22b",
            },
          ]}
        />
        <ComponentWithVariationsComponent />
      </>
    );
  },
};
