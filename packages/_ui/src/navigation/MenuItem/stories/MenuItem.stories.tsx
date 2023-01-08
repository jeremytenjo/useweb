//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";

import MenuItem, { type MenuItemProps } from "../src/index";

import Docs from "./MenuItem.docs";

const defaultArgs: MenuItemProps = {
  name: "MenuItem",
};

export default {
  title: "navigation/MenuItem",
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

const Template = (args: MenuItemProps) => {
  return (
    <>
      <MenuItem {...args} />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: MenuItemProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
