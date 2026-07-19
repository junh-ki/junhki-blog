import { JSX, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts, type BlogPost } from '../data/blogPosts';
import TagList from '../components/TagList';
import { getYoutubeThumbnailUrl } from '../utils/youtube';

export default function BlogPage(): JSX.Element {
  useEffect((): void => {
    document.title = 'Blog | JunhKi';
  }, []);

  return (
    <div className="container pb-4">
      <div className="mb-4">
        <h2 className="mb-1">Blog</h2>
        <p className="text-secondary mb-0">Travel clips and other things outside of engineering work.</p>
      </div>
      <div className="row g-3">
        {blogPosts.map((post: BlogPost) => {
          const videoThumbnailUrl = post.youtubeUrl ? getYoutubeThumbnailUrl(post.youtubeUrl) : null;
          const thumbnailUrl = videoThumbnailUrl ?? post.cardImageUrl;
          return (
          <div key={post.slug} className="col-lg-4 col-md-6">
            <article className="blog-card h-100 border rounded-3 bg-white shadow-sm d-flex flex-column overflow-hidden">
              <Link to={`/blog/${post.slug}`} style={{ display: 'block', textDecoration: 'none', position: 'relative' }}>
                {thumbnailUrl ? (
                  <div style={{ height: '160px', overflow: 'hidden', background: '#f8f9fa', position: 'relative' }}>
                    <img
                      src={thumbnailUrl}
                      alt={post.cardImageAlt ?? post.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
                    />
                    {videoThumbnailUrl && (
                      <div
                        className="d-flex align-items-center justify-content-center"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'rgba(0,0,0,0.15)',
                        }}
                      >
                        <span
                          className="d-flex align-items-center justify-content-center"
                          style={{
                            width: '44px',
                            height: '44px',
                            borderRadius: '50%',
                            background: 'rgba(0,0,0,0.6)',
                            color: '#fff',
                            fontSize: '1.1rem',
                            paddingLeft: '3px',
                          }}
                        >
                          ▶
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{ height: '160px', background: 'linear-gradient(135deg, #212529 0%, #343a40 100%)' }}
                  >
                    <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '2.5rem' }}>✎</span>
                  </div>
                )}
                <span
                  style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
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
              </Link>
              <div className="p-3 d-flex flex-column flex-grow-1">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <small className="text-secondary">{post.publishedAt}</small>
                  <small className="text-secondary">{post.readTime}</small>
                </div>
                <h5 className="mb-2">
                  <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                    {post.title}
                  </Link>
                </h5>
                {post.filmedAt && <small className="text-secondary d-block mb-2">Filmed: {post.filmedAt}</small>}
                <p className="text-secondary mb-3 flex-grow-1">{post.excerpt}</p>
                <TagList tags={post.tags} />
                <div className="mt-3">
                  <Link to={`/blog/${post.slug}`} className="btn btn-outline-dark btn-sm">
                    Read post
                  </Link>
                </div>
              </div>
            </article>
          </div>
          );
        })}
      </div>
    </div>
  );
}
