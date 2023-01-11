//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CarsModalComponent from "../CarsModal";

export default {
  title: "design/FigmaToCode/lib/components/CarsModal",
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
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=607%3A363
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b6371ede-3975-44b3-bbad-788486354bfb",
            },
          ]}
        />
        <CarsModalComponent />
      </>
    );
  },
};
