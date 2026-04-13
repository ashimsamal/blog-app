// src/pages/IndividualPostPage.jsx
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import CommentSection from '../components/blog/CommentSection';

const categoryIcons = ['💻', '🌐', '⚛️', '🎨', '🔧', '📦', '🚀', '🔐', '📊', '🧪'];

function IndividualPostPage() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [postLoading, setPostLoading] = useState(true);
  const [postError, setPostError] = useState(null);

  // Fetch Post
  useEffect(() => {
    setPostLoading(true);
    setPostError(null);
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(response => {
        if (!response.ok) throw new Error('Post not found.');
        return response.json();
      })
      .then(data => {
        setPost(data);
        setPostLoading(false);
      })
      .catch(err => {
        console.error('Error fetching post:', err);
        setPostError('Unable to load post. Post may not exist.');
        setPostLoading(false);
      });
  }, [id]);

  // Fetch author once post is loaded.
  useEffect(() => {
    if (!post) return;
    fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
      .then(response => {
        if (!response.ok) throw new Error('User not found.');
        return response.json();
      })
      .then(data => setAuthor(data))
      .catch(err => console.error('Error fetching author:', err));
  }, [post]);

  if (postLoading) {
    return (
      <main className="page-wrapper">
        <div className="loading-state">
          <div className="loading-spinner" aria-label="Loading post" />
          <p>Loading post…</p>
        </div>
      </main>
    );
  }

  if (postError || !post) {
    return (
      <main className="page-wrapper">
        <div className="error-state">
          <span className="error-state__icon">⚠️</span>
          <p>{postError || 'Post not found.'}</p>
          <Link to="/" className="back-link">← Back to Blog Posts</Link>
        </div>
      </main>
    );
  }

  const icon = categoryIcons[(post.id - 1) % categoryIcons.length];

  const authorInitials = author
    ? author.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : `U${post.userId}`;

  return (
    <main className="page-wrapper">
      <Link to="/" className="back-link">← Back to Blog Posts</Link>

      <article className="blog-post">
        {/* Hero */}
        <div className="blog-post__hero">
          <span className="blog-post__hero-icon">{icon}</span>
          <span className="blog-post__hero-label">Post #{post.id}</span>
        </div>

        <div className="blog-post__body">
          {/* Title */}
          <h1 className="blog-post__title">{post.title}</h1>

          {/* Author details */}
          <div className="blog-post__meta">
            <div className="blog-post__meta-item">
              <div className="blog-post__author-avatar">{authorInitials}</div>
              <div className="blog-post__author-info">
                {author ? (
                  <>
                    <span className="blog-post__author-name">{author.name}</span>
                    <span className="blog-post__author-email">{author.email}</span>
                  </>
                ) : (
                  <span>User {post.userId}</span>
                )}
              </div>
            </div>
          </div>

          {/* Full Content */}
          <div className="blog-post__content">
            <p>{post.body}</p>
          </div>
        </div>
      </article>

      {/* Comments - pass postId so CommentSection can fetch from API */}
      <CommentSection postId={post.id} />
    </main>
  );
}

export default IndividualPostPage;