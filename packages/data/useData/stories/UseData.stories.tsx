import create from 'zustand'

import UseDataUi from '../../UseDataUi/src'
import useData, {
  type CreatorProps,
  type RemoverProps,
  type UpdaterProps,
} from '../src/useData/src'

export default {
  title: 'Data/useData',
  args: {
    show: null,
  },
  component: useData,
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
  console.log(props.newItem, props.latestData)
  return {
    newItem: props.newItem,
  }
}

const updater = async (props: UpdaterProps<DataSchema>) => {
  // make database call here
  console.log(props.value, props.payload)
  return {
    updatedItem: props.value,
  }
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

  console.log('latestMovies get', latestMovies.get)

  return (
    <div>
      <div style={{ display: 'grid', gridGap: '10px', gridAutoFlow: 'column' }}>
        <button
          onClick={() => {
            return latestMovies.get.exec({
              id: 'execId',
            })
          }}
        >
          Get
        </button>
        <button
          onClick={() => {
            return latestMovies.create.exec({
              newItem: { id: Math.random(), name: 'Tenjo' },
            })
          }}
        >
          Create
        </button>
        <button
          onClick={() => {
            return latestMovies.update.exec({
              value: { id: 1, name: 'New Jeremy' },
            })
          }}
        >
          Update
        </button>
        <button
          onClick={() => {
            return latestMovies.remove.exec({ id: 1 })
          }}
        >
          Remove
        </button>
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

const useCreatorStore = create<UseNameStoreProps>((set) => {
  return {
    category: '1',
    setcategory: ({ value }) => {
      return set(() => {
        return { category: value }
      })
    },
  }
})

type CreatorDataSchema = {
  id: string
  category: string
}

type CreatorPayloadSchema = {
  category: string
}

const useCreators = () => {
  const fetcher = async (payload: CreatorPayloadSchema = { category: '' }) => {
    return [
      {
        id: 'creator-1',
        category: payload.category,
      },
    ]
  }

  const creatorStore = useCreatorStore()

  const creators = useData<CreatorDataSchema, CreatorPayloadSchema>({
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
