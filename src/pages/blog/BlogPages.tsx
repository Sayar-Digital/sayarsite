import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BlogLayout } from './BlogLayout'
import { findPost, formatPostDate, POSTS, readingMinutes, type Block, type Inline } from './posts'

function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title
    document.title = title
    return () => {
      document.title = previous
    }
  }, [title])
}

function isExternal(href: string) {
  return href.startsWith('http')
}

function renderInline(part: Inline, index: number) {
  if (typeof part === 'string') return part
  return (
    <a
      key={index}
      href={part.href}
      {...(isExternal(part.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {part.text}
    </a>
  )
}

function renderBlock(block: Block, index: number) {
  switch (block.type) {
    case 'p':
      return <p key={index}>{block.content.map(renderInline)}</p>
    case 'h2':
      return <h2 key={index}>{block.text}</h2>
    case 'ul':
      return (
        <ul key={index}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'img':
      return (
        <figure key={index} className="sb-figure">
          <img src={block.src} alt={block.alt} loading="lazy" />
          <figcaption>{block.caption}</figcaption>
        </figure>
      )
  }
}

function PostMeta({ date, minutes }: { date: string; minutes: number }) {
  return (
    <p className="sb-meta">
      <time dateTime={date}>{formatPostDate(date)}</time>
      <span aria-hidden="true"> · </span>
      {minutes} min read
    </p>
  )
}

export function BlogIndexPage() {
  useDocumentTitle('Blog | Sayar')

  return (
    <BlogLayout>
      <header className="sb-hero">
        <div className="sl-wrap sb-hero-inner">
          <h1>Blog</h1>
        </div>
      </header>
      <section className="sb-list" aria-label="Posts">
        <div className="sl-wrap sb-grid">
          {POSTS.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="sb-card">
              <PostMeta date={post.date} minutes={readingMinutes(post)} />
              <h2>{post.title}</h2>
              <p className="sb-card-excerpt">{post.excerpt}</p>
              <span className="sb-card-more">Read the post →</span>
            </Link>
          ))}
        </div>
      </section>
    </BlogLayout>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const post = findPost(slug)
  useDocumentTitle(post ? `${post.title} | Sayar` : 'Post not found | Sayar')

  useEffect(() => {
    document.documentElement.scrollTop = 0
  }, [slug])

  if (!post) {
    return (
      <BlogLayout>
        <div className="sl-wrap sb-article">
          <h1>We couldn’t find that post</h1>
          <p>
            It may have moved. <Link to="/blog">See all posts</Link>.
          </p>
        </div>
      </BlogLayout>
    )
  }

  const others = POSTS.filter((other) => other.slug !== post.slug).slice(0, 3)

  return (
    <BlogLayout>
      <article className="sb-article">
        <Link to="/blog" className="sb-back">
          ← All posts
        </Link>
        <h1>{post.title}</h1>
        <PostMeta date={post.date} minutes={readingMinutes(post)} />
        <div className="sb-body">{post.body.map(renderBlock)}</div>
      </article>
      <aside className="sb-more" aria-label="More posts">
        <div className="sl-wrap sb-more-inner">
          <div className="sl-eyebrow">More from the blog</div>
          <div className="sb-more-grid">
            {others.map((other) => (
              <Link key={other.slug} to={`/blog/${other.slug}`} className="sb-more-card">
                <span className="sb-more-title">{other.title}</span>
                <span className="sb-more-excerpt">{other.excerpt}</span>
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </BlogLayout>
  )
}
