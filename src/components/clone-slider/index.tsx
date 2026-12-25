'use client'

import { useEffect } from 'react'

/**
 * Arrows, dots and full-size photos for the captured Divi sliders and galleries.
 *
 * The capture drops Divi's scripts, which leaves only the first slide of the
 * home page's banner and photo gallery reachable. The arrows and dots reuse
 * Divi's own class names, so the captured CSS styles them as on the source site.
 */
function wireSlider(slider: HTMLElement): () => void {
  const slides = Array.from(
    slider.querySelectorAll<HTMLElement>('.et_pb_slide, .et_pb_gallery_item')
  )
  if (slides.length < 2) return () => {}

  let current = 0
  const dots: HTMLButtonElement[] = []

  const show = (next: number) => {
    current = (next + slides.length) % slides.length
    slides.forEach((slide, i) => {
      slide.style.display = i === current ? 'block' : 'none'
      slide.classList.toggle('et-pb-active-slide', i === current)
    })
    dots.forEach((dot, i) => {
      dot.classList.toggle('et-pb-active-control', i === current)
      dot.setAttribute('aria-current', String(i === current))
    })
  }

  const button = (label: string, className: string, onClick: () => void) => {
    const el = document.createElement('button')
    el.type = 'button'
    el.className = className
    el.setAttribute('aria-label', label)
    el.addEventListener('click', onClick)
    return el
  }

  const arrows = document.createElement('div')
  arrows.className = 'et-pb-slider-arrows'
  arrows.append(
    button('Previous slide', 'et-pb-arrow-prev', () => show(current - 1)),
    button('Next slide', 'et-pb-arrow-next', () => show(current + 1))
  )

  const controls = document.createElement('div')
  controls.className = 'et-pb-controllers'
  slides.forEach((_, i) => {
    const dot = button(`Slide ${i + 1} of ${slides.length}`, 'ambo-dot', () => show(i))
    dots.push(dot)
    controls.append(dot)
  })

  slider.append(arrows, controls)
  show(0)

  return () => {
    arrows.remove()
    controls.remove()
    slides.forEach((slide) => slide.style.removeProperty('display'))
  }
}

/** Opens a gallery's photos full size on the page, with previous and next. */
function wireLightbox(gallery: HTMLElement): () => void {
  const links = Array.from(gallery.querySelectorAll<HTMLAnchorElement>('.et_pb_gallery_image > a'))
  if (links.length === 0) return () => {}

  let current = 0
  const dialog = document.createElement('dialog')
  dialog.className = 'ambo-lightbox'
  dialog.setAttribute('aria-label', 'Photo')
  const photo = document.createElement('img')

  const show = (next: number) => {
    current = (next + links.length) % links.length
    photo.src = links[current].href
    photo.alt = links[current].querySelector('img')?.alt ?? ''
  }
  const button = (label: string, text: string, onClick: () => void) => {
    const el = document.createElement('button')
    el.type = 'button'
    el.textContent = text
    el.setAttribute('aria-label', label)
    el.addEventListener('click', onClick)
    return el
  }
  dialog.append(
    photo,
    button('Previous photo', '‹', () => show(current - 1)),
    button('Next photo', '›', () => show(current + 1)),
    button('Close', '×', () => dialog.close())
  )
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1)
    if (event.key === 'ArrowRight') show(current + 1)
  })

  const open = links.map((link, i) => {
    const handler = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      show(i)
      dialog.showModal()
    }
    link.addEventListener('click', handler)
    return () => link.removeEventListener('click', handler)
  })
  document.body.append(dialog)

  return () => {
    open.forEach((off) => off())
    dialog.remove()
  }
}

export default function CloneSlider() {
  useEffect(() => {
    const teardowns = [
      ...Array.from(document.querySelectorAll<HTMLElement>('.ffc-clone .et_pb_slider')).map(
        wireSlider
      ),
      ...Array.from(document.querySelectorAll<HTMLElement>('.ffc-clone .et_pb_gallery')).map(
        wireLightbox
      ),
    ]
    return () => teardowns.forEach((off) => off())
  }, [])

  return null
}
