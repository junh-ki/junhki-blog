import { JSX, useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { blogPosts, type BlogPost, type BlogSection } from '../data/blogPosts';
import TagList from '../components/TagList';
import YoutubePlayer from '../components/YoutubePlayer';

function SectionBody({ body }: { body: string }): JSX.Element {
  const paragraphs = body.split('\n\n');
  return (
    <>
      {paragraphs.map((para, i) => (
        <p key={i} className="text-secondary mb-2">
          {para}
        </p>
      ))}
    </>
  );
}

export default function BlogPostPage(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const post: BlogPost | undefined = blogPosts.find((p) => p.slug === slug);

  useEffect((): void => {
    if (post) {
      document.title = `${post.title} | JunhKi`;
    }
  }, [post]);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="container pb-4">
      <div className="mb-3">
        <Link to="/blog" className="btn btn-sm btn-outline-secondary">
          ← Blog
        </Link>
      </div>

      <div className="shadow-sm border rounded-3 p-4 p-md-5 bg-white mb-4">
        <div className="mb-3 d-flex align-items-center gap-2">
          <span
            style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              padding: '2px 8px',
              borderRadius: '4px',
              background: '#e8590c',
              color: '#fff',
            }}
          >
            Blog
          </span>
          <small className="text-secondary">
            {post.publishedAt} · {post.readTime}
          </small>
        </div>
        <h2 className="mb-3">{post.title}</h2>
        {post.filmedAt && <p className="text-secondary mb-2">Filmed: {post.filmedAt}</p>}
        <TagList tags={post.tags} />

        <hr className="my-4" />

        <p className="lead text-secondary mb-4">{post.content.intro}</p>

        {post.youtubeUrl && (
          <div className="mb-4">
            <YoutubePlayer url={post.youtubeUrl} />
          </div>
        )}

        {post.content.sections.map((section: BlogSection) => (
          <div key={section.heading} className="mb-4">
            <h5 className="mb-2">{section.heading}</h5>
            <SectionBody body={section.body} />
          </div>
        ))}
      </div>
    </div>
  );
}
