export type GroupArrayDataProps = { array: any[]; groupLength?: number }

export default function groupArrayData({
  array = [],
  groupLength = 3,
}: GroupArrayDataProps) {
  const groupedArray = array.reduce(
    (r, e, i) => {return (i % groupLength ? r[r.length - 1].push(e) : r.push([e])) && r},
    [],
  )

  return { groupedArray }
}

export type GroupArrayDataReturn = ReturnType<typeof groupArrayData>
