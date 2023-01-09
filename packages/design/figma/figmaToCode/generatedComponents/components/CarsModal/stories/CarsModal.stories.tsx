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
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/0fa11634-b866-453f-bd4e-5bf58bf9d93d",
            },
          ]}
        />
        <CarsModalComponent />
      </>
    );
  },
};
