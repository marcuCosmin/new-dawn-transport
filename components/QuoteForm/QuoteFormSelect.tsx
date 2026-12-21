import {
  Field,
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react"

import { QuoteFormIcon } from "./QuoteFormIcon"

type QuoteFormSelectProps<Option extends string> = {
  label: string
  options: readonly Option[]
  value: Option
  onChange: (value: Option) => void
}

export const QuoteFormSelect = <Option extends string>({
  label,
  options,
  value,
  onChange,
}: QuoteFormSelectProps<Option>) => (
  <Field className="col-span-full flex flex-col gap-[.35rem]">
    <Label>{label}</Label>
    <Listbox
      value={value}
      onChange={onChange}
    >
      <ListboxButton className="form-control group flex cursor-pointer items-center justify-between gap-3 data-open:border-ink">
        {value}
        <QuoteFormIcon
          name="chevron"
          className="mr-[.2rem] shrink-0 text-soft transition-transform group-data-open:rotate-180"
        />
      </ListboxButton>
      <ListboxOptions
        anchor={{ to: "bottom start", gap: 6, padding: 12 }}
        modal={false}
        transition
        className="z-30 w-(--button-width) border border-ink bg-lilac py-1 transition duration-150 ease-out focus:outline-none data-closed:opacity-0"
      >
        {options.map(option => (
          <ListboxOption
            key={option}
            value={option}
            className="group flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-[1.05rem] leading-[1.3] data-focus:bg-ink data-focus:text-cream"
          >
            {option}
            <QuoteFormIcon
              name="check"
              className="invisible shrink-0 group-data-selected:visible"
            />
          </ListboxOption>
        ))}
      </ListboxOptions>
    </Listbox>
  </Field>
)
