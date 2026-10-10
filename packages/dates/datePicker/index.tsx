import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'

import monthList from '../utils/monthList'

type DatePickerProps = {
  type: 'month' | 'year'
  onSelect: (value: any) => void
  yearRange?: [number, number]
}

export default function DatePicker({ type, onSelect, yearRange }: DatePickerProps) {
  const currentYear = new Date().getFullYear()
  const years =
    yearRange && yearRange.length === 2
      ? Array.from(
          { length: yearRange[1] - yearRange[0] + 1 },
          (_, i) => { return yearRange[0] + i },
        )
      : Array.from({ length: 20 }, (_, i) => { return currentYear - 10 + i })

  const options = type === 'month' ? monthList : years

  return (
    <Select
      defaultValue={type === 'month' ? monthList[new Date().getMonth()] : currentYear}
      onChange={(event) => {
        onSelect(event.target.value)
      }}
      size='small'
    >
      {options.map((option) => {
        return (
          <MenuItem key={String(option)} value={option}>
            {option}
          </MenuItem>
        )
      })}
    </Select>
  )
}
