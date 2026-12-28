import { useState } from 'react';
import { Send } from 'lucide-react';

export function CommentThread({ comments = [], onPostComment }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onPostComment(text.trim());
    setText('');
  };

  return (
    <div>
      <h4 style={{ fontSize: 14, marginBottom: 8 }}>Comments ({comments.length})</h4>
      <div className="comment-list">
        {comments.length === 0 ? (
          <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
            No comments yet. Add a progress note or technical hint below.
          </p>
        ) : (
          comments.map((cmt) => (
            <div key={cmt.id} className="comment-item">
              <div className="comment-item-header">
                <strong>{cmt.authorName}</strong>
                <span>{new Date(cmt.createdAt).toLocaleDateString()}</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{cmt.text}</p>
            </div>
          ))
        )}
      </div>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          className="form-input"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Write a comment"
        />
        <button type="submit" className="btn btn-primary" disabled={!text.trim()}>
          <Send size={15} /> Post
        </button>
      </form>
    </div>
  );
}
