import Link from 'next/link'
import { formatDate } from '@/lib/formatDate'
import { getBlogPosts } from '@/lib/blog'

export const metadata = {
  title: 'Blog',
  description:
    'Practical guides to CAD automation, AI, and engineering software.',
  alternates: { canonical: '/blog' },
  openGraph: { title: 'Aboni Tech blog', url: '/blog' },
}
export default async function BlogPage() {
  const posts = await getBlogPosts()
  return (
    <div className="wrap posts">
      <header>
        <p className="eyebrow">Blog</p>
        <h1>Engineering notes</h1>
      </header>
      {posts.map((post) => (
        <article key={post.slug}>
          <time className="font-mono text-sm" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
          <h2>
            <Link href={'/blog/' + post.slug}>{post.title}</Link>
          </h2>
          {post.excerpt && <p>{post.excerpt}</p>}
        </article>
      ))}
    </div>
  )
}
