//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import PixelPerfect from "@useweb/pixel-perfect";

import CarsModalComponent from "../CarsModal";

export default {
  title: "design/FigmaToCode/lib/components",
};

export const CarsModal = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              url: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1993d5a3-abc1-4cb9-bd21-6ed1d2862b94",
            },
          ]}
        />
        <CarsModalComponent />
      </>
    );
  },
};
