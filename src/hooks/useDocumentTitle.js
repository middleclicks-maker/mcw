import { useEffect } from 'react'

const BASE = 'MiddleClick'

export default function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE}` : `${BASE} — Future Learning & Innovation Labs`
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', description)
    }
  }, [title, description])
}
