'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { BagItem } from '@/lib/whatsapp'

const STORAGE_KEY = 'nbb.bag.v1'

type BagContext = {
  items: BagItem[]
  count: number
  total: number
  /** Set when an item was just added, so the header icon can react. */
  lastAdded: number
  add: (item: Omit<BagItem, 'key' | 'qty'> & { qty?: number }) => void
  remove: (key: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  isOpen: boolean
  open: () => void
  close: () => void
}

const Ctx = createContext<BagContext | null>(null)

/**
 * Ready-made sets are single physical items with fixed specs, so the slug alone
 * identifies a line. (Custom sets never enter the bag - they're quoted first.)
 */
function makeKey(i: Omit<BagItem, 'key' | 'qty'>): string {
  return i.slug
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>([])
  const [isOpen, setOpen] = useState(false)
  const [lastAdded, setLastAdded] = useState(0)
  const [hydrated, setHydrated] = useState(false)

  // Read the persisted bag after mount.
  //
  // This has to be an effect. localStorage doesn't exist while the static export
  // prerenders, and seeding useState from it directly would make the client's
  // first render disagree with the server HTML and blow up hydration. So the
  // first paint is deliberately an empty bag, corrected immediately after.
  //
  /* eslint-disable react-hooks/set-state-in-effect -- deferred read of an external store; see above */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch {
      // Corrupt or unavailable storage just means an empty bag.
    }
    setHydrated(true)
  }, [])
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Private mode / quota. Losing persistence is survivable; crashing isn't.
    }
  }, [items, hydrated])

  const add: BagContext['add'] = useCallback((incoming) => {
    const key = makeKey(incoming)
    const qty = incoming.qty ?? 1
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key)
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      }
      return [...prev, { ...incoming, key, qty }]
    })
    setLastAdded(Date.now())
  }, [])

  const remove = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((i) => i.key !== key)
        : prev.map((i) => (i.key === key ? { ...i, qty } : i))
    )
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<BagContext>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.priceGhs * i.qty, 0),
      lastAdded,
      add,
      remove,
      setQty,
      clear,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
    }),
    [items, lastAdded, isOpen, add, remove, setQty, clear]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useBag(): BagContext {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useBag must be used inside <BagProvider>')
  return ctx
}
