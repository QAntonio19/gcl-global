// Menú principal, con los mismos ids y page-ids que generaba WordPress.
// Las clases current-menu-item / current_page_item son las que dibujan el
// subrayado del elemento activo (definido en css/style.css).
export const menu = [
  { id: 15, pageId: 2, to: '/', label: 'Home', home: true },
  { id: 14, pageId: 6, to: '/growth-driven-design', label: 'growth driven design' },
  { id: 13, pageId: 8, to: '/inbound-marketing', label: 'inbound marketing' },
  { id: 12, pageId: 10, to: '/contact-us', label: 'contact us' },
]

// Reproduce exactamente el class="" que WordPress ponía en cada <li>.
export function menuItemClass(item, pathname, { withId = true } = {}) {
  const classes = ['menu-item', 'menu-item-type-post_type', 'menu-item-object-page']
  if (item.home) classes.push('menu-item-home')
  if (item.to === pathname) {
    classes.push('current-menu-item', 'page_item', `page-item-${item.pageId}`, 'current_page_item')
  }
  if (withId) classes.push(`menu-item-${item.id}`)
  return classes.join(' ')
}
