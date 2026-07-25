// Posts homologados al estilo brutalista. Un componente, parametrizado por slug.
import { Link } from 'react-router-dom'
import { usePageSetup } from '../lib/usePageSetup.js'
import { posts } from '../data/content.js'

export default function BlogPost({ slug }) {
  const post = posts.find((p) => p.slug === slug)
  usePageSetup(`${post ? post.title : 'Article'} — GCL Global`)

  if (!post) {
    return (
      <section className="ex-phero ex-wrap">
        <h1 className="ex-phero__title">Not found</h1>
        <p className="ex-phero__sub"><Link to="/" style={{ color: '#f7931e' }}>Back home</Link></p>
      </section>
    )
  }

  const others = posts.filter((p) => p.slug !== slug)

  return (
    <>
      <section className="ex-phero ex-wrap">
        <span className="ex-phero__index" data-ex-reveal>Journal — {post.date}</span>
        <h1 className="ex-phero__title" data-ex-title>{post.title}</h1>
      </section>

      <article className="ex-wrap">
        <div className="ex-article">
          {post.body.map((block, i) => {
            if (block.type === 'h2') return <h2 key={i} data-ex-reveal>{block.text}</h2>
            if (block.type === 'list')
              return <ul key={i} data-ex-reveal>{block.items.map((it) => <li key={it.slice(0, 20)}>{it}</li>)}</ul>
            return <p key={i} data-ex-reveal>{block.text}</p>
          })}
        </div>
        <div className="ex-article__more">
          <span className="ex-label" data-ex-reveal>Keep reading</span>
          {others.map((o) => <Link key={o.slug} to={`/${o.slug}`} data-ex-reveal>{o.title}</Link>)}
        </div>
      </article>
    </>
  )
}
