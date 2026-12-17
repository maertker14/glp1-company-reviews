import { CHECKED_LABEL, type Source } from '../data/providers'

export function Checked() {
  return <span className="checked">{CHECKED_LABEL}</span>
}

export function SourceLinks({ sources, provider }: { sources: Source[]; provider: string }) {
  return (
    <ul className="sources">
      {sources.map((s) => (
        <li key={s.url}>
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            {s.label}
            <span className="sr-only"> ({provider}, opens in a new tab)</span>
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
