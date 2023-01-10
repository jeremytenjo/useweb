//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";

import Popover, { type PopoverProps } from "../src/index";

import Docs from "./Popover.docs";

const defaultArgs: PopoverProps = {
  name: "Popover",
};

export default {
  title: "feedback/Popover",
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

const Template = (args: PopoverProps) => {
  return (
    <>
      <Popover {...args} />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: PopoverProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
