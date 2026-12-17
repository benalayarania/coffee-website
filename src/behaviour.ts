/** Interactive parts. The page is complete and readable without them. */

const one = <T extends Element>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)!
const all = <T extends Element>(selector: string, root: ParentNode = document) => [...root.querySelectorAll<T>(selector)]

export function phoneMenu() {
  const button = one<HTMLButtonElement>('.burger')
  const nav = one('#nav')
  const set = (open: boolean) => button.setAttribute('aria-expanded', String(open))
  const isOpen = () => button.getAttribute('aria-expanded') === 'true'
  button.addEventListener('click', () => set(!isOpen()))
  nav.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) set(false) })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !isOpen()) return
    set(false)
    button.focus()
  })
}

/** Marks the menu entry of the section being read. */
export function currentSection() {
  if (!('IntersectionObserver' in window)) return
  const links = new Map(all<HTMLAnchorElement>('#nav a').map((a) => [a.hash.slice(1), a]))
  const observer = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = links.get(e.target.id)!
      if (e.isIntersecting) link.setAttribute('aria-current', 'true')
      else link.removeAttribute('aria-current')
    }
  }, { rootMargin: '-45% 0px -54%' })
  for (const id of links.keys()) observer.observe(document.getElementById(id)!)
}

/** Tabs following the WAI-ARIA pattern: arrow keys, Home and End. Without JavaScript all panels are shown. */
export function menuTabs() {
  const tabs = all<HTMLButtonElement>('[role=tab]')
  const select = (tab: HTMLButtonElement, focus: boolean) => {
    for (const t of tabs) {
      const on = t === tab
      t.setAttribute('aria-selected', String(on))
      t.tabIndex = on ? 0 : -1
      document.getElementById(t.getAttribute('aria-controls')!)!.hidden = !on
    }
    if (focus) tab.focus()
    tab.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab, false))
    tab.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
      if (to === undefined) return
      e.preventDefault()
      select(tabs[(to + tabs.length) % tabs.length], true)
    })
  })
  for (const t of tabs.slice(1)) document.getElementById(t.getAttribute('aria-controls')!)!.hidden = true
}

/** The carousel is a normal scrolling row; the arrows only scroll it. */
export function carousel() {
  const track = one<HTMLElement>('.track')
  const buttons = all<HTMLButtonElement>('[data-scroll]')
  const step = () => (track.children[1] as HTMLElement).offsetLeft - (track.children[0] as HTMLElement).offsetLeft
  const update = () => {
    buttons[0].disabled = track.scrollLeft <= 4
    buttons[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
  }
  for (const b of buttons) b.addEventListener('click', () => track.scrollBy({ left: Number(b.dataset.scroll) * step(), behavior: calm() ? 'auto' : 'smooth' }))
  track.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  update()
}
const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

export function lightbox() {
  const dialog = one<HTMLDialogElement>('#lightbox')
  const image = one<HTMLImageElement>('img', dialog)
  const caption = one('figcaption', dialog)
  const links = all<HTMLAnchorElement>('[data-index]')
  let at = 0
  const show = (index: number) => {
    at = (index + links.length) % links.length
    const small = one<HTMLImageElement>('img', links[at])
    image.src = links[at].href
    image.alt = small.alt
    image.width = small.width
    image.height = small.height
    // The attributes keep the real proportions while the large photo loads.
    for (const side of ['width', 'height']) image.setAttribute(side, small.getAttribute(side)!)
    caption.textContent = `${small.alt} (${at + 1} of ${links.length})`
  }
  links.forEach((link, i) => link.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return // let people open a new tab
    e.preventDefault()
    show(i)
    dialog.showModal()
  }))
  one('.close', dialog).addEventListener('click', () => dialog.close())
  one('.prev', dialog).addEventListener('click', () => show(at - 1))
  one('.next', dialog).addEventListener('click', () => show(at + 1))
  dialog.addEventListener('click', (e) => { if (e.target === dialog || (e.target as Element).tagName === 'FIGURE') dialog.close() })
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1)
    if (e.key === 'ArrowLeft') show(at - 1)
  })
}

export interface Message { name: string; email: string; message: string }
export function validate(m: Message): Partial<Message> {
  const errors: Partial<Message> = {}
  if (m.name.trim().length < 2) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email.trim())) errors.email = 'Enter an email address like name@example.com.'
  if (m.message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

export function contactForm() {
  const form = one<HTMLFormElement>('#contact')
  const result = one('.result', form)
  const fields = all<HTMLInputElement | HTMLTextAreaElement>('input, textarea', form)
  let tried = false

  const check = () => {
    const errors = validate(Object.fromEntries(fields.map((f) => [f.name, f.value])) as unknown as Message)
    for (const field of fields) {
      const text = errors[field.name as keyof Message]
      const id = `${field.id}-error`
      let note = document.getElementById(id)
      if (!text) {
        note?.remove()
        field.removeAttribute('aria-invalid')
        field.removeAttribute('aria-describedby')
        continue
      }
      if (!note) {
        note = Object.assign(document.createElement('p'), { id, className: 'error' })
        field.after(note)
      }
      note.textContent = text
      field.setAttribute('aria-invalid', 'true')
      field.setAttribute('aria-describedby', id)
    }
    return fields.find((f) => f.name in errors)
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    tried = true
    const first = check()
    first?.focus()
    result.textContent = first ? '' : 'Your message is complete. This invented café has no inbox, so nothing was sent.'
  })
  form.addEventListener('input', () => {
    result.textContent = ''
    if (tried) check()
  })
}

export function start() {
  phoneMenu()
  currentSection()
  menuTabs()
  carousel()
  lightbox()
  contactForm()
}
