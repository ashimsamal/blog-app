// src/components/blog/CommentSection.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const avatarColors = ['#c0392b', '#2980b9', '#27ae60', '#8e44ad', '#d35400', '#16a085'];

const getAvatarColor = (name) => {
  let sum = 0;
  for (const ch of name) sum = sum + ch.charCodeAt(0);
  return avatarColors[sum % avatarColors.length];
};

const getInitials = (name) =>
  name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

function Comment({ comment, isNew }) {
  const displayName = comment.name || comment.author || 'Anonymous';
  const displayText = comment.body || comment.text || '';

  return (
    <div className={`comment${isNew ? ' comment--new' : ''}`}>
      <div
        className="comment__avatar"
        style={{ background: getAvatarColor(displayName) }}
      >
        {getInitials(displayName)}
      </div>
      <div className="comment__body">
        <div className="comment__header">
          <span className="comment__author">{displayName}</span>
          {comment.email && (
            <span className="comment__email">{comment.email}</span>
          )}
        </div>
        <p className="comment__text">{displayText}</p>
      </div>
    </div>
  );
}

function CommentSection({ postId }) {
  const { user } = useAuth();   // Get Logged-in User from Context

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Name is pre-filled from logged-in user; read-only when authenticated.
  const [text, setText] = useState('');
  const [newestId, setNewestId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // Fetch comments from API when postId changes.
  useEffect(() => {
    if (!postId) return;
    setLoading(true);
    setError(null);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch comments.');
        return response.json();
      })
      .then(data => {
        setComments(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching comments:', err);
        setError('Unable to load comments. Please try again later.');
        setLoading(false);
      });
  }, [postId]);

  const handleSubmit = () => {
    const trimmedName = user ? user.username : '';
    const trimmedText = text.trim();
    if (!trimmedName || !trimmedText) return;

    setSubmitting(true);
    setSubmitError(null);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        postId,
        name: trimmedName,
        email: '',
        body: trimmedText,
      }),
    })
      .then(response => {
        if (!response.ok) throw new Error('Failed to post comment.');
        return response.json();
      })
      .then(newComment => {
        // JSONPlaceholder returns new comment with fake ID (201).
        // Assign unique local ID so it renders correctly.
        const commentWithLocalId = { ...newComment, id: Date.now() };
        setComments(prev => [...prev, commentWithLocalId]);
        setNewestId(commentWithLocalId.id);
        setName('');
        setText('');
        setSubmitting(false);
      })
      .catch(err => {
        console.error('Error posting comment:', err);
        setSubmitError('Failed to post your comment. Please try again.');
        setSubmitting(false);
      });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  };

  return (
    <section className="comments">
      <h3 className="comments__title">
        Comments
        {!loading && (
          <span className="comments__count-badge">{comments.length}</span>
        )}
      </h3>

      {/* Comment Form - visible only to logged-in users */}
      {user ? (
        <div className="comment-form">
          <label className="comment-form__label">Leave a Comment</label>

          {/* Username is auto-filled and read-only from the logged-in user. */}
          <div className="comment-form__name-display">
            <span className="comment-form__name-icon">👤</span>
            <span className="comment-form__name-value">{user.username}</span>
            <span className="comment-form__name-badge">Logged in</span>
          </div>

          <textarea
            className="comment-form__input"
            placeholder="Share your thoughts… (Ctrl+Enter to submit)"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Your comment"
          />

          {submitError && (
            <p className="comment-form__error">{submitError}</p>
          )}

          <div className="comment-form__footer">
            <button
              className="comment-form__submit"
              onClick={handleSubmit}
              disabled={!text.trim() || submitting}
            >
              {submitting ? '⏳ Posting…' : '✈️ Post Comment'}
            </button>
          </div>
        </div>
      ) : (
        /* Not Logged In - show prompt to login */
        <div className="comment-login-prompt">
          <div className="comment-login-prompt__icon">🔒</div>
          <p className="comment-login-prompt__text">
            You must be logged in to leave a comment.
          </p>
          <Link to="/login" className="comment-login-prompt__btn">
            🔑 Sign In to Comment
          </Link>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="loading-state">
          <div className="loading-spinner" aria-label="Loading comments" />
          <p>Loading Comments…</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-state">
          <span className="error-state__icon">⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {/* Comment List */}
      {!loading && !error && (
        comments.length === 0 ? (
          <div className="comments__empty">
            <span className="comments__empty-icon">💬</span>
            <p>No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          <div className="comment-list">
            {comments.map(comment => (
              <Comment
                key={comment.id}
                comment={comment}
                isNew={comment.id === newestId}
              />
            ))}
          </div>
        )
      )}
    </section>
  );
}

export default CommentSection;