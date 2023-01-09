//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";

import Drawer, { type DrawerProps } from "../src/index";

import Docs from "./Drawer.docs";

const defaultArgs: DrawerProps = {
  name: "Drawer",
};

export default {
  title: "feedback/Drawer",
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

const Template = (args: DrawerProps) => {
  return (
    <>
      <Drawer {...args} />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: DrawerProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
