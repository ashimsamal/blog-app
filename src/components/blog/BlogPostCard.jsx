// src/components/blog/BlogPostCard.jsx
import { Link } from 'react-router-dom';

const categoryIcons = ['💻', '🌐', '⚛️', '🎨', '🔧', '📦', '🚀', '🔐', '📊', '🧪'];

function BlogPostCard({ post }) {
  // Come up with consistent icon and category label from post ID.
  const icon = categoryIcons[(post.id - 1) % categoryIcons.length];
  const excerpt = post.body.length > 120 ? post.body.slice(0, 120) + '…' : post.body;

  return (
    <article className="post-card">
      <div className="post-card__hero">
        <span className="post-card__hero-icon">{icon}</span>
        <span className="post-card__category">Post #{post.id}</span>
      </div>

      <div className="post-card__body">
        <h2 className="post-card__title">
          <Link to={`/posts/${post.id}`}>{post.title}</Link>
        </h2>

        <p className="post-card__excerpt">{excerpt}</p>

        <div className="post-card__meta">
          <div className="post-card__meta-item">
            <span>✍️</span>
            <span>User {post.userId}</span>
          </div>
        </div>

        <Link to={`/posts/${post.id}`} className="post-card__read-more">
          Read Full Post →
        </Link>
      </div>
    </article>
  );
}

export default BlogPostCard;