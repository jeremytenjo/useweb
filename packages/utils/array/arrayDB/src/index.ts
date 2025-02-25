const validate = (item, options = { validate: 'item' }) => {
  if (!item) throw new Error(`${options.validate} prop required`)
}

export type AddTypes = {
  data: any
  idKey?: string
  insertMethod?: 'push' | 'unshift'
  ifExists?: 'add' | 'replace' | 'remove'
}

export type UpdateTypes<ArrayDataSchema> = {
  data: ArrayDataSchema
  id: string | number
  idKey?: string
  replaceIdWith?: string
}

export type RemoveTypes = {
  id: string | number
  idKey?: string
}

export default {
  add: <ArrayDataSchema>(
    array: ArrayDataSchema[] = [],
    { data, idKey = 'id', insertMethod = 'push', ifExists = 'replace' }: AddTypes,
  ): ArrayDataSchema[] => {
    validate(data)
    let newData = array.slice() as any
    const exists = newData.some((cItem) => {
      return cItem[idKey] === data[idKey]
    })

    if (!exists) {
      newData[insertMethod](data)
    } else {
      if (ifExists === 'replace') {
        newData = newData.map((item: any) => {
          return item[idKey] === data[idKey] ? data : item
        })
      }

      if (ifExists === 'remove') {
        newData = newData.filter((item: any) => {
          return item[idKey] !== data[idKey]
        })
      }

      if (ifExists === 'add') {
        newData[insertMethod](data)
      }
    }

    return newData
  },

  update: <ArrayDataSchema>(
    array: ArrayDataSchema[] = [],
    { data, id, idKey = 'id', replaceIdWith }: UpdateTypes<ArrayDataSchema>,
  ): ArrayDataSchema[] => {
    validate(data)
    validate(id, { validate: 'id' })
    const newData = array.slice()
    const itemInDataIndex = array.findIndex((data) => {
      return data[idKey] === id
    })
    newData[itemInDataIndex] = data
    newData[itemInDataIndex][idKey] = id

    if (replaceIdWith) {
      newData[itemInDataIndex][idKey] = replaceIdWith
    }

    return newData
  },

  remove: <ArrayDataSchema>(
    array: ArrayDataSchema[] = [],
    { id, idKey = 'id' }: RemoveTypes,
  ): ArrayDataSchema[] => {
    validate(id, { validate: 'id' })
    let newData = array.slice()
    newData = newData.filter((item) => {
      return item[idKey] !== id
    })

    return newData
  },

  reset: <ArrayDataSchema>(): ArrayDataSchema[] => {
    return []
  },
}
