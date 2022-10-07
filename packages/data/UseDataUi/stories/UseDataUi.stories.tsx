//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";

import UseDataUi, { type UseDataUiProps } from "../src/index";

import Docs from "./UseDataUi.docs";

const defaultArgs: UseDataUiProps = {
  name: "UseDataUi",
};

export default {
  title: "Users/jeremytenjo/Dev/useweb/packages/data/UseDataUi",
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

const Template = (args: UseDataUiProps) => {
  return (
    <>
      <UseDataUi {...args} />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: UseDataUiProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
