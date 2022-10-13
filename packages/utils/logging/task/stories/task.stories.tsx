//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";
import AsyncTester from "@useweb/async-tester";

import task, { type TaskProps } from "../src/index";

import Docs from "./task.docs";

const defaultArgs: TaskProps = {
  name: "task",
};

export default {
  title: "Users/jeremytenjo/Dev/useweb/packages/utils/logging/task",
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

const Template = (args: TaskProps) => {
  const fn = async () => task(args);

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

// const variantArgs: TaskProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
