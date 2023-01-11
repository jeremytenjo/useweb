//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import ComponentChildrenComponentInstanceComponent from "../ComponentChildrenComponentInstance";

export default {
  title: "design/FigmaToCode/lib/components/ComponentChildrenComponentInstance",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=481%3A272
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/137d3be1-e15a-430e-9fe1-36288ef1512d",
            },
          ]}
        />
        <ComponentChildrenComponentInstanceComponent />
      </>
    );
  },
};
