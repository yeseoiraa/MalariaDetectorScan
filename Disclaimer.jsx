import { AlertIcon } from './Icons.jsx'

export default function Disclaimer({ children }) {
  return (
    <p role="note" className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-xl bg-warn-soft px-4 py-3 text-base leading-relaxed text-warn">
      <AlertIcon className="mt-0.5 shrink-0" width="22" height="22" />
      <span>{children}</span>
    </p>
  )
}
