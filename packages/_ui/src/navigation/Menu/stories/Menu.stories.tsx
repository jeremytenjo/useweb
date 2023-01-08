//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";

import Menu, { type MenuProps } from "../src/index";

import Docs from "./Menu.docs";

const defaultArgs: MenuProps = {
  name: "Menu",
};

export default {
  title: "navigation/Menu",
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

const Template = (args: MenuProps) => {
  return (
    <>
      <Menu {...args} />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: MenuProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
