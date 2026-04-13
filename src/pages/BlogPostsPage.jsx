// src/pages/BlogPostsPage.jsx
import { useState, useEffect } from 'react';
import BlogPostCard from '../components/blog/BlogPostCard';

function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch posts.');
        return response.json();
      })
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching posts:', err);
        setError('Unable to load blog posts. Please try again later.');
        setLoading(false);
      });
  }, []);

  return (
    <main className="page-wrapper">
      <header className="page-header">
        <h1 className="page-header__title">My Blog</h1>
        <p className="page-header__subtitle">
          Thoughts on web development, design, and the craft of building software.
        </p>
      </header>

      {loading && (
        <div className="loading-state">
          <div className="loading-spinner" aria-label="Loading posts" />
          <p>Loading posts…</p>
        </div>
      )}

      {error && (
        <div className="error-state">
          <span className="error-state__icon">⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="posts-grid">
          {posts.map(post => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}

export default BlogPostsPage;