//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import AsyncTester from "@useweb/async-tester";

import formatToUnits, { type FormatToUnitsProps } from "../src/index";

import Docs from "./formatToUnits.docs";

const defaultArgs: FormatToUnitsProps = {
  name: "formatToUnits",
};

export default {
  title: "Users/jeremytenjo/Dev/useweb/packages/utils/numbers/formatToUnits",
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

const Template = (args: FormatToUnitsProps) => {
  const fn = async () => formatToUnits(args);

  return (
    <>
      <AsyncTester fn={fn} autoExec />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: FormatToUnitsProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
