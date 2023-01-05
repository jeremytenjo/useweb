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
              url: "",
            },
          ]}
        />
        <CarsModalComponent />
      </>
    );
  },
};
