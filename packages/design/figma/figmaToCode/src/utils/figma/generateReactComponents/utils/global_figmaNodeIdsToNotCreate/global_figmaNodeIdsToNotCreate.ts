export function global_figmaNodeIdsNotToCreateGet() {
  const figmaNodeIdsNotToCreate = global?.figmaNodeIdsNotToCreate || []

  return { figmaNodeIdsNotToCreate }
}

type igmaNodeIdsNotToreateId = string | number

export function global_figmaNodeIdsNotToreateAdd(props: { id: igmaNodeIdsNotToreateId }) {
  const { figmaNodeIdsNotToCreate } = global_figmaNodeIdsNotToCreateGet()

  const figmaNodeIdsNotToCreateCopy = [...figmaNodeIdsNotToCreate]

  figmaNodeIdsNotToCreateCopy.push(props.id)

  global.figmaNodeIdsNotToCreate = figmaNodeIdsNotToCreateCopy
}

export function global_getIdIsInFigmaNodeIdsNotToCreate(props: {
  id: igmaNodeIdsNotToreateId
}) {
  const { figmaNodeIdsNotToCreate } = global_figmaNodeIdsNotToCreateGet()

  const idIsInFigmaNodeIdsNotToCreate = figmaNodeIdsNotToCreate.some(
    (n) => n === props.id,
  )

  console.log({ idIsInFigmaNodeIdsNotToCreate })
  return { idIsInFigmaNodeIdsNotToCreate }
}
