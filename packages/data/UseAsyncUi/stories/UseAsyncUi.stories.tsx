//https://storybook.js.org/docs/react/writing-docs/docs-page
import useAsync from '@useweb/use-async';
import React from 'react';

import sleep from '../../../utils/misc/sleep/sleep';
import UseAsyncUi from '../src/index';

import Docs from './UseAsyncUi.docs';

export default {
  title: 'Users/jeremytenjo/Dev/useweb/packages/data/UseAsyncUi',
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
};

type ResultSchema = {
  movies: {
    name: string;
  }[];
};

type ExecProps = {
  showError: boolean;
};

const Template = () => {
  const getMovies = useAsync<ExecProps, ResultSchema>({
    fn: async (props) => {
      if (props?.showError) {
        throw new Error('Error ');
      }

      await sleep({ ms: 2000 });

      return {
        movies: [{ name: 'Avengers' }],
      };
    },
  });

  return (
    <>
      <button onClick={() => getMovies.exec()}>trigger result</button>

      <button onClick={() => getMovies.exec({ showError: true })}>
        trigger error
      </button>

      <UseAsyncUi<ExecProps, ResultSchema>
        asyncFunctionVariable={getMovies}
        result={({ result }) => {
          return <div>{JSON.stringify(result, null, 2)}</div>;
        }}
        loading={() => {
          return <div>loading</div>;
        }}
        error={({ error }) => {
          return <div>{error.toString()}</div>;
        }}
      />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: UseAsyncUiProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
