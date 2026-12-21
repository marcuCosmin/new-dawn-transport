import {
  DayPicker,
  type ChevronProps,
  type ClassNames,
  type DayButtonProps,
} from "@daypicker/react"
import { enGB } from "@daypicker/react/locale"
import { useEffect, useRef } from "react"

import { QuoteFormIcon } from "./QuoteFormIcon"

const chevronRotations: Record<
  NonNullable<ChevronProps["orientation"]>,
  string
> = {
  up: "rotate-180",
  down: "",
  left: "rotate-90",
  right: "-rotate-90",
}

const monthButtonClassName =
  "flex size-9 cursor-pointer items-center justify-center text-soft hover:text-ink aria-disabled:pointer-events-none aria-disabled:opacity-30"

const calendarClassNames: Partial<ClassNames> = {
  root: "text-ink",
  month: "grid grid-cols-[auto_1fr_auto] items-center gap-y-2",
  month_caption: "text-center font-serif text-[1.3rem] leading-none",
  button_previous: monthButtonClassName,
  button_next: monthButtonClassName,
  month_grid: "col-span-3",
  weekday: "h-8 text-[.78rem] font-normal tracking-[.02em] text-soft",
  day: "group p-0 text-center",
  day_button:
    "mx-auto flex size-9 cursor-pointer items-center justify-center text-[.95rem] hover:bg-lilac-deep focus-visible:outline-offset-1 group-data-today:underline group-data-today:underline-offset-4 group-data-selected:bg-ink group-data-selected:text-cream group-data-selected:hover:bg-ink group-data-disabled:cursor-default group-data-disabled:text-soft/40 group-data-disabled:hover:bg-transparent sm:size-10",
}

type CalendarChevronProps = Pick<ChevronProps, "orientation">

const CalendarChevron = ({ orientation = "left" }: CalendarChevronProps) => (
  <QuoteFormIcon
    name="chevron"
    className={chevronRotations[orientation]}
  />
)

// Replaces DayPicker's DayButton, whose focus() scrolls the page to the
// popover before it has been positioned under the date field.
const CalendarDayButton = ({
  day,
  modifiers,
  ...buttonProps
}: DayButtonProps) => {
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (modifiers.focused) {
      ref.current?.focus({ preventScroll: true })
    }
  }, [modifiers.focused])

  return (
    <button
      ref={ref}
      {...buttonProps}
    />
  )
}

type QuoteFormCalendarProps = {
  selected: Date | undefined
  onSelect: (date: Date) => void
}

export const QuoteFormCalendar = ({
  selected,
  onSelect,
}: QuoteFormCalendarProps) => {
  const today = new Date()

  return (
    <DayPicker
      mode="single"
      required
      selected={selected}
      onSelect={onSelect}
      locale={enGB}
      autoFocus
      navLayout="around"
      defaultMonth={selected ?? today}
      startMonth={today}
      disabled={{ before: today }}
      components={{ Chevron: CalendarChevron, DayButton: CalendarDayButton }}
      classNames={calendarClassNames}
    />
  )
}
