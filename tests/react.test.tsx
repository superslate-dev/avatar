import {describe, expect, it} from 'bun:test'
import {renderToStaticMarkup} from 'react-dom/server'
import {createAvatar} from '../src'
import {Avatar} from '../src/react'

describe('@superslate/avatar/react', () => {
  it('renders an inline SVG inside a sized span wrapper', () => {
    const html = renderToStaticMarkup(
      <Avatar
        shape="zenith"
        palette="electric-iris"
        appearance="dark"
        variantId="user-42"
        drift={8}
        size={96}
        className="custom-avatar"
        initials="SS"
      />,
    )

    expect(html).toContain('class="custom-avatar"')
    expect(html).toContain('width:96px')
    expect(html).toContain('height:96px')
    expect(html).toContain('<svg ')
    expect(html).toContain('width="96" height="96" viewBox="0 0 64 64"')
    expect(html).toContain('>SS</text>')
  })

  it('renders the same avatar for options that serialize to the same memo key', () => {
    const omitted = renderToStaticMarkup(
      <Avatar shape="prism" palette="solar-amber" appearance="dark" tone={{}} />,
    )
    const undefinedField = renderToStaticMarkup(
      <Avatar shape="prism" palette="solar-amber" appearance="dark" tone={{lightness: undefined}} />,
    )

    expect(undefinedField).toBe(omitted)
  })

  it('renders exactly the createAvatar SVG for inline object options', () => {
    const options = {
      shape: 'veil',
      palette: {
        id: 'inline',
        name: 'Inline',
        colors: createAvatar({palette: 'electric-iris'}).colors,
      },
      tone: {hue: 40, chroma: 0.8, lightness: -0.05},
      appearance: 'dark',
      variantId: 'user-7',
      drift: 4,
      size: 48,
      background: null,
      initials: 'ab',
    } as const

    expect(renderToStaticMarkup(<Avatar {...options} />)).toContain(createAvatar(options).svg)
  })
})
