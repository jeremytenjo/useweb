import * as React from 'react'
import create from 'zustand'

import useData, { type CreatorProps, type UpdaterProps, type RemoverProps } from '../src'
import UseDataUi from '../../UseDataUi/src'

import Docs from './UseData.docs'

export default {
  title: 'Data/useData',
  args: {
    show: null,
  },
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: () => <Docs />,
    },
  },
}

type DataSchema = {
  id: number
  name: string
}

type FetcherPayloadProps = {
  id: string
}

const fetcher = async (payload: FetcherPayloadProps = { id: '' }) => {
  console.log('fetcher payload', payload)

  let data = [
    {
      id: 1,
      name: 'jeremy',
    },
  ]

  if (payload.id === 'execId') {
    data = [{ id: 1, name: 'exec data' }]
  }

  return data
}

const creator = async (props: CreatorProps<DataSchema>) => {
  // make database call here
  console.log(props.value, props.latestData)
  return {
    newItem: props.value,
  }
}

const updater = async (props: UpdaterProps<DataSchema>) => {
  // make database call here
  console.log(props.updatedItem, props.latestData)
  return ''
}

const remover = (props: RemoverProps<DataSchema>) => {
  // make database call here
  console.log(props.removedItemId, props.latestData)
  return { removedItemId: props.removedItemId, latestData: props.latestData }
}

const useLatestMovies = () => {
  const latestMovies = useData<DataSchema, FetcherPayloadProps>({
    id: 'latestMovies',
    get: {
      fetcher,
      fetcherPayload: {
        id: 'initailId',
      },
    },
    create: { creator },
    update: { updater },
    remove: { remover },
  })

  return latestMovies
}

const Template = () => {
  const latestMovies = useLatestMovies()

  return (
    <div>
      <div style={{ display: 'grid', gridGap: '10px', gridAutoFlow: 'column' }}>
        <button
          onClick={() =>
            latestMovies.get.exec({
              id: 'execId',
            })
          }
        >
          Get
        </button>
        <button
          onClick={() =>
            latestMovies.create.exec({ value: { id: Math.random(), name: 'Tenjo' } })
          }
        >
          Create
        </button>
        <button
          onClick={() =>
            latestMovies.update.exec({ id: 1, value: { id: 1, name: 'New Jeremy' } })
          }
        >
          Update
        </button>
        <button onClick={() => latestMovies.remove.exec({ id: 1 })}>Remove</button>
      </div>

      <br />
      <p>Result:</p>
      <br />
      {latestMovies.get.data && <p>{JSON.stringify(latestMovies.get.data)}</p>}

      <br />
      <OtherComponent />
      <OtherComponent />
    </div>
  )
}

const OtherComponent = () => {
  const latestMovies = useLatestMovies()

  return (
    <div>
      <p>Other Component:</p>
      <br />
      {latestMovies.get.data && <p>{JSON.stringify(latestMovies.get.data)}</p>}
    </div>
  )
}

export const Example = Template.bind({})

// Dynamic ID example

type UseNameStoreProps = {
  category: string
  setcategory: (props: { value: string }) => any
}

const useCreatorStore = create<UseNameStoreProps>((set) => ({
  category: '1',
  setcategory: ({ value }) => set(() => ({ category: value })),
}))

type FetcherPayloadPropsDynamiId = {
  category: string
}

const useCreators = () => {
  const fetcher = async (payload: FetcherPayloadPropsDynamiId = { category: '' }) => {
    return [
      {
        category: payload.category,
      },
    ]
  }

  const creatorStore = useCreatorStore()

  const creators = useData<FetcherPayloadPropsDynamiId, FetcherPayloadPropsDynamiId>({
    id: `creatorsList/${creatorStore.category}`,
    get: {
      fetcher,
      fetcherPayload: {
        category: creatorStore.category,
      },
    },
  })

  return creators
}

const DynamicIdExample = () => {
  const creatorStore = useCreatorStore()
  const creators = useCreators()

  return (
    <>
      <select
        onChange={(p) => {
          creatorStore.setcategory({ value: p.target.value })
        }}
      >
        <option value={'1'}>hola 1</option>
        <option value={'2'}>hola 2</option>
        <option value={'3'}>hola 3</option>
        <option value={'4'}>hola 4</option>
        <option value={'5'}>hola 5</option>
      </select>

      <UseDataUi
        asyncFunctionVariable={creators}
        data={(props) => {
          return <div>{JSON.stringify(props)}</div>
        }}
        emptyData={() => {
          return <div>emptyData</div>
        }}
        loading={() => {
          return <div>loading</div>
        }}
        error={() => {
          return <div>error</div>
        }}
      />
    </>
  )
}

export const DynamicId = {
  render: () => {
    return <DynamicIdExample />
  },
}

// Empty data example

const EmptyDataExample = () => {
  const fetcher = async () => {
    return []
  }

  const emptyData = useData<any, any>({
    id: `emptyData`,
    get: {
      fetcher,
    },
  })

  console.log(emptyData.get.dataIsEmpty)

  if (emptyData.get.dataIsEmpty) {
    return <div>Success empty data</div>
  }

  return <div>Error</div>
}

export const EmptyData = {
  render: () => {
    return <EmptyDataExample />
  },
}
