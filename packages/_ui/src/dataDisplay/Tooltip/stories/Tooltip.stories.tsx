//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";

import Tooltip, { type TooltipProps } from "../src/index";

import Docs from "./Tooltip.docs";

const defaultArgs: TooltipProps = {
  name: "Tooltip",
};

export default {
  title: "dataDisplay/Tooltip",
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

const Template = (args: TooltipProps) => {
  return (
    <>
      <Tooltip {...args} />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: TooltipProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
