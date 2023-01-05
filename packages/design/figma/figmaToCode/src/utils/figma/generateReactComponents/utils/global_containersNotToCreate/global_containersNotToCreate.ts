import type FigmaNodeProps from '../../../../../data/FigmaNodeProps.js'

type ContainersNotToCreate = string | number

// containers not to create
export function global_containersNotToCreate_get() {
  const containersNotToCreateRaw = global?.containersNotToCreate || []
  const containersNotToCreate = containersNotToCreateRaw

  return { containersNotToCreate }
}

export function global_containersNotToCreate_add(props: { id: ContainersNotToCreate }) {
  const { containersNotToCreate } = global_containersNotToCreate_get()
  const containersNotToCreateCopy = [...containersNotToCreate]

  containersNotToCreateCopy.push(props.id)

  global.containersNotToCreate = containersNotToCreateCopy
}

export const global_containersNotToCreate_add_children = (props: {
  figmaNodeChildren: FigmaNodeProps[]
}) => {
  const figmaNodeChildren = props.figmaNodeChildren || []

  figmaNodeChildren?.forEach((c) => {
    global_containersNotToCreate_add({ id: c.id })

    if (c?.children?.length) {
      global_containersNotToCreate_add_children({
        figmaNodeChildren: c.children,
      })
    }
  })
}
