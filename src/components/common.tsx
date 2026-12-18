import { CHECKED_LABEL, checkedLabelFor, type Source } from '../data/providers'

export function Checked({ at }: { at?: string }) {
  return <span className="checked">{at ? checkedLabelFor(at) : CHECKED_LABEL}</span>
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
