import type FigmaNodeProps from '../../../../../data/FigmaNodeProps.js'

type FigmaNodeIdsNotToreateId = string | number

// ids to exclude from not to create list
const getExludedIds = () => {
  const excludedFigmaNodeIdsNotToCreate = global?.excludedFigmaNodeIdsNotToCreate || []
  return { excludedFigmaNodeIdsNotToCreate }
}

const AddIdToExclude = (props: { id: FigmaNodeIdsNotToreateId }) => {
  const { excludedFigmaNodeIdsNotToCreate } = getExludedIds()
  excludedFigmaNodeIdsNotToCreate.push(props.id)
  global.excludedFigmaNodeIdsNotToCreate = excludedFigmaNodeIdsNotToCreate
}

// ids not to create
export function global_figmaNodeIdsNotToCreateGet() {
  const figmaNodeIdsNotToCreateRaw = global?.figmaNodeIdsNotToCreate || []
  const figmaNodeIdsNotToCreate = figmaNodeIdsNotToCreateRaw

  return { figmaNodeIdsNotToCreate }
}

export function global_figmaNodeIdsNotToCreateAdd(props: {
  id: FigmaNodeIdsNotToreateId
  exclude?: boolean
}) {
  if (props.exclude) {
    return AddIdToExclude({ id: props.id })
  }

  const { figmaNodeIdsNotToCreate } = global_figmaNodeIdsNotToCreateGet()
  const figmaNodeIdsNotToCreateCopy = [...figmaNodeIdsNotToCreate]

  figmaNodeIdsNotToCreateCopy.push(props.id)

  global.figmaNodeIdsNotToCreate = figmaNodeIdsNotToCreateCopy
}

export function global_getIdIsInFigmaNodeIdsNotToCreate(props: {
  id: FigmaNodeIdsNotToreateId
}) {
  const { figmaNodeIdsNotToCreate } = global_figmaNodeIdsNotToCreateGet()
  const idsExcludingExludedIds = figmaNodeIdsNotToCreate.filter((r) => {
    return !getExludedIds().excludedFigmaNodeIdsNotToCreate.some((c) => c === r)
  })
  const idIsInFigmaNodeIdsNotToCreate = idsExcludingExludedIds.some((n) => {
    return n === props.id
  })

  return { idIsInFigmaNodeIdsNotToCreate, figmaNodeIdsNotToCreate }
}

export const global_addFigmaNodeChildrenToIdsNotToCreate = (props: {
  figmaNodeChildren: FigmaNodeProps[]
}) => {
  const figmaNodeChildren = props.figmaNodeChildren || []

  figmaNodeChildren?.forEach((c) => {
    global_figmaNodeIdsNotToCreateAdd({ id: c.id })

    if (c?.children?.length) {
      global_addFigmaNodeChildrenToIdsNotToCreate({
        figmaNodeChildren: c.children,
      })
    }
  })
}

export const global_removeFigmaNodeChildrenToIdsNotToCreate = (props: {
  figmaNodeChildren: FigmaNodeProps[]
}) => {
  const figmaNodeChildren = props.figmaNodeChildren || []

  figmaNodeChildren?.forEach((c) => {
    const { figmaNodeIdsNotToCreate } = global_figmaNodeIdsNotToCreateGet()
    const figmaNodeIdsNotToCreateCopy = figmaNodeIdsNotToCreate.filter(
      (fn) => fn !== c.id,
    )

    global.figmaNodeIdsNotToCreate = figmaNodeIdsNotToCreateCopy

    if (c?.children?.length) {
      global_removeFigmaNodeChildrenToIdsNotToCreate({
        figmaNodeChildren: c.children,
      })
    }
  })
}

// /////
