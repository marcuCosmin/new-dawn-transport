import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react"
import dynamic from "next/dynamic"
import { useId } from "react"

import { QuoteFormIcon } from "./QuoteFormIcon"

const QuoteFormCalendar = dynamic(() =>
  import("./QuoteFormCalendar").then(
    ({ QuoteFormCalendar }) => QuoteFormCalendar
  )
)

const preloadCalendar = () => import("./QuoteFormCalendar")

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "long",
  year: "numeric",
})

type QuoteFormDatePickerProps = {
  label: string
  value: Date | undefined
  onChange: (value: Date) => void
}

export const QuoteFormDatePicker = ({
  label,
  value,
  onChange,
}: QuoteFormDatePickerProps) => {
  const id = useId()
  const labelId = `${id}-label`
  const valueId = `${id}-value`

  return (
    <div className="flex flex-col gap-[.35rem]">
      <label
        id={labelId}
        htmlFor={id}
      >
        {label}
      </label>
      <Popover>
        <PopoverButton
          id={id}
          aria-labelledby={`${labelId} ${valueId}`}
          onPointerEnter={preloadCalendar}
          onFocus={preloadCalendar}
          className="form-control flex cursor-pointer items-center justify-between gap-3 data-open:border-ink"
        >
          <span
            id={valueId}
            className={value ? undefined : "text-soft/60"}
          >
            {value ? dateFormat.format(value) : "Choose a date"}
          </span>
          <QuoteFormIcon
            name="calendar"
            className="mr-[.2rem] shrink-0 text-soft"
          />
        </PopoverButton>
        <PopoverPanel
          anchor={{ to: "bottom start", gap: 6, padding: 12 }}
          transition
          className="z-30 border border-ink bg-lilac p-3 transition duration-150 ease-out data-closed:opacity-0 sm:p-4"
        >
          {({ close }) => (
            <QuoteFormCalendar
              selected={value}
              onSelect={date => {
                onChange(date)
                close()
              }}
            />
          )}
        </PopoverPanel>
      </Popover>
    </div>
  )
}
