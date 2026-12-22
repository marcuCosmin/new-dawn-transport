type QuoteFormErrorProps = {
  id: string
  message: string | undefined
}

export const QuoteFormError = ({ id, message }: QuoteFormErrorProps) =>
  message && (
    <p
      id={id}
      className="text-[.88rem] leading-[1.4] text-error"
    >
      {message}
    </p>
  )
