import { existsSync } from 'node:fs'
import '@testing-library/jest-dom/vitest'
import { screen, within } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { FAVOURITES, GALLERY, MENU } from '../site/content'
import { body, head } from '../site/page'
import { start, validate } from '../src/behaviour'

// jsdom does not implement modal dialogs.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true }
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false }

describe('built page', () => {
  beforeEach(() => { document.body.innerHTML = body() })

  it('contains every dish with its price before any script runs', () => {
    for (const { items } of MENU) for (const i of items) expect(screen.getAllByText(i.name, { selector: 'dt' })).toHaveLength(1)
    expect(document.querySelectorAll('[role=tabpanel][hidden]')).toHaveLength(0)
    expect(FAVOURITES.every((f) => f.price)).toBe(true)
  })
  it('refers only to pictures that exist', () => {
    const files = [...(head() + body()).matchAll(/\.\/(img\/[\w-]+\.(?:webp|jpg))/g)].map((m) => m[1])
    expect(files.length).toBeGreaterThan(30)
    for (const f of new Set(files)) expect(existsSync(`public/${f}`), f).toBe(true)
    expect(existsSync('public/img/share.jpg')).toBe(true)
  })
  it('has one main heading, text for every picture, and working links inside the page', () => {
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    for (const img of document.querySelectorAll('main img')) expect(img).toHaveAttribute('alt', expect.stringMatching(/\w{3}/))
    for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) expect(document.querySelector(a.hash), a.hash).not.toBeNull()
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('never claims to be a real business', () => {
    expect(screen.getByText('Coffee House is an invented café.')).toBeInTheDocument()
    expect(head() + body()).not.toMatch(/ld\+json|tel:|mailto:/)
  })
})

describe('behaviour', () => {
  const user = userEvent.setup()
  beforeEach(() => {
    document.body.innerHTML = body()
    start()
  })

  it('switches the menu with the mouse and the keyboard', async () => {
    const panels = () => screen.getAllByRole('tabpanel').map((p) => p.id)
    expect(panels()).toEqual(['panel-hot'])
    await user.click(screen.getByRole('tab', { name: 'Cakes' }))
    expect(panels()).toEqual(['panel-desserts'])
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Burgers and fries' })).toHaveFocus()
    await user.keyboard('{End}{ArrowRight}')
    expect(panels()).toEqual(['panel-hot'])
    expect(screen.getAllByRole('tab').filter((t) => t.tabIndex === 0)).toHaveLength(1)
  })
  it('opens photos and goes round the gallery', async () => {
    await user.click(screen.getByRole('link', { name: `Enlarge: ${GALLERY[0].alt}` }))
    const box = within(screen.getByRole('dialog'))
    expect(box.getByText(`${GALLERY[0].alt} (1 of 8)`)).toBeInTheDocument()
    await user.click(box.getByRole('button', { name: 'Previous photo' }))
    expect(box.getByRole('img', { name: GALLERY[7].alt })).toBeInTheDocument()
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(box.getByText(/\(2 of 8\)/)).toBeInTheDocument()
    await user.click(box.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
  it('reports form errors, clears them as they are fixed, and is honest at the end', async () => {
    const send = screen.getByRole('button', { name: 'Check my message' })
    await user.click(send)
    const name = screen.getByLabelText('Name')
    expect(name).toHaveFocus()
    expect(name).toHaveAccessibleDescription('Enter your name.')
    await user.type(name, 'Nour')
    expect(name).not.toHaveAttribute('aria-invalid')
    await user.type(screen.getByLabelText('Email'), 'nour@example.com')
    await user.type(screen.getByLabelText('Message'), 'A table for ten, please.')
    await user.click(send)
    expect(screen.getByRole('status')).toHaveTextContent('nothing was sent')
  })
  it('opens and closes the phone menu', async () => {
    const button = screen.getByRole('button', { name: 'Menu' })
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()
  })
})

it('validates each field', () => {
  expect(validate({ name: 'Ed', email: 'a@b.co', message: 'Ten letters' })).toEqual({})
  expect(Object.keys(validate({ name: ' ', email: 'a@b', message: 'short' }))).toEqual(['name', 'email', 'message'])
})
