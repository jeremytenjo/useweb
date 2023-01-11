//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import TableComponent from "../Table";

export default {
  title: "design/FigmaToCode/pages/Table",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=678%3A241
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/beb5bf4f-fdb7-4a82-baf4-31e9c6e945b7",
            },
          ]}
        />
        <TableComponent />
      </>
    );
  },
};
