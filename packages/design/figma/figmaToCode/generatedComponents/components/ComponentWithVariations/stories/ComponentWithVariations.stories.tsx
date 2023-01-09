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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/d80fa36f-0d81-4a7c-abe1-d7cd33a8ac3c",
            },
          ]}
        />
        <ComponentWithVariationsComponent />
      </>
    );
  },
};
