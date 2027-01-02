export interface Segment<Value extends string = string> {
  value: Value
  label: string
  isDisabled?: boolean
}

export interface SegmentsProps<Value extends string = string> {
  value: Value
  segments: ReadonlyArray<Segment<Value>>
  onValueChange: (value: Value) => void
  label: string
  className?: string
  itemClassName?: string
}
