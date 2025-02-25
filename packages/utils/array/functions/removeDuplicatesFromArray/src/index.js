export default function removeDuplicatesFromArray({ data, comp }) {
  return comp ? handleArrayOfObjects(data, comp) : handleArrayWithSingleValues(data)
}

// [1,2]
const handleArrayWithSingleValues = (data) => {
  return Array.from(new Set(data))
}
// [{name: 'df', name: 'kk}]
const handleArrayOfObjects = (data, comp) => {
  const uniqueData = data
    .map((e) => {
      return e[comp]
    })
    .map((e, i, final) => {
      return final.indexOf(e) === i && i
    })
    .filter((e) => {
      return data[e]
    })
    .map((e) => {
      return data[e]
    })

  return uniqueData
}
