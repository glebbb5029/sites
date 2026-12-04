'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'

const phoneNumber = '+7 (919) 233-45-65'
const phoneLink = 'tel:+79192334565'

function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent) ||
    (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
}

function copyWithSelection(text: string) {
  const input = document.createElement('textarea')
  input.value = text
  input.readOnly = true
  input.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none'
  const previousFocus = document.activeElement
  document.body.append(input)
  try {
    input.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    input.remove()
    if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true })
  }
}

export function CareersContact() {
  const [notice, setNotice] = useState<'copied' | 'manual' | null>(null)
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (timeout.current !== null) clearTimeout(timeout.current)
  }, [])

  async function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (isMobileDevice()) return
    event.preventDefault()

    let copied = false
    try {
      await navigator.clipboard.writeText(phoneNumber)
      copied = true
    } catch {
      copied = copyWithSelection(phoneNumber)
    }

    if (timeout.current !== null) clearTimeout(timeout.current)
    setNotice(copied ? 'copied' : 'manual')
    if (copied) timeout.current = setTimeout(() => setNotice(null), 3800)
  }

  return <>
    <a href={phoneLink} onClick={handleClick}>Работа в TapiTi</a>
    <div role="status" aria-atomic="true" className="careers-status">
      {notice === 'copied' && <p className="careers-toast">Номер {phoneNumber} скопирован</p>}
      {notice === 'manual' && <p className="careers-manual">Не удалось скопировать автоматически. Номер: <span>{phoneNumber}</span></p>}
    </div>
  </>
}
