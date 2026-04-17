import { createFileRoute, Link } from '@tanstack/react-router'
import { marked } from 'marked'
import { allPosts } from 'content-collections'

export const Route = createFileRoute('/posts/$slug')({
  loader: async ({ params }) => {
    const post = allPosts.find((post) => post.slug === params.slug)
    if (!post) throw new Error('Post not found')
    return post
  },
  component: RouteComponent,
})

function RouteComponent() {
  const post = Route.useLoaderData()

  return (
    <div className="bg-[#080810] min-h-screen">
      <div className="grid-bg hero-glow">
        <div className="max-w-2xl mx-auto px-4 pt-20 pb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-cyan-400 transition-colors mb-10 uppercase tracking-widest"
          >
            ← Volver
          </Link>
          <div className="flex gap-2 flex-wrap mb-4">
            {post.categories.map((cat) => (
              <span key={cat} className="category-badge text-xs font-mono px-2 py-0.5 rounded-full">
                {cat}
              </span>
            ))}
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">{post.title}</h1>
          <p className="text-xs font-mono text-slate-500 mb-6">{post.date}</p>
          <p className="text-slate-400 text-lg leading-relaxed mb-10">{post.summary}</p>
          <div className="section-divider mb-10" />
        </div>
      </div>
      <div className="max-w-2xl mx-auto px-4 pb-24">
        <div
          className="prose prose-invert prose-headings:text-white prose-p:text-slate-400 prose-li:text-slate-400 prose-strong:text-white max-w-none"
          dangerouslySetInnerHTML={{ __html: marked(post.content) }}
        />
        <div className="mt-16 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-cyan-400 transition-colors uppercase tracking-widest"
          >
            ← Ver todos los mods
          </Link>
        </div>
      </div>
    </div>
  )
}
