import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/api';

const PostDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const { data } = await API.get(`/posts/${id}`);
      setPost(data.post);
      setComments(data.comments);
    } catch (err) {
      setError('Post not found');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    if (!user) return navigate('/login');
    try {
      const { data } = await API.put(`/posts/${id}/like`);
      setPost(prev => ({ ...prev, likes: Array(data.likes).fill(null), dislikes: Array(data.dislikes).fill(null), _liked: data.liked, _disliked: data.disliked }));
      fetchPost();
    } catch (err) { console.error(err); }
  };

  const handleDislike = async () => {
    if (!user) return navigate('/login');
    try {
      const { data } = await API.put(`/posts/${id}/dislike`);
      setPost(prev => ({ ...prev, likes: Array(data.likes).fill(null), dislikes: Array(data.dislikes).fill(null), _liked: data.liked, _disliked: data.disliked }));
      fetchPost();
    } catch (err) { console.error(err); }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    if (!user) return navigate('/login');

    setActionLoading(true);
    try {
      const { data } = await API.post(`/posts/${id}/comments`, { text: commentText });
      setComments([data, ...comments]);
      setCommentText('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add comment');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await API.delete(`/comments/${commentId}`);
      setComments(comments.filter(c => c._id !== commentId));
    } catch (err) {
      console.error(err);
    }
  };

  const isAuthor = user && post && post.author?._id === user._id;
  const isLiked = user && post && post.likes?.some(l => (l?._id || l) === user._id);
  const isDisliked = user && post && post.dislikes?.some(d => (d?._id || d) === user._id);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (error || !post) return (
    <div className="error-page">
      <h2>Post not found</h2>
      <Link to="/" className="btn btn-primary">Go Home</Link>
    </div>
  );

  return (
    <div className="post-detail-page">
      <article className="post-detail">
        <div className="post-detail-header">
          <div className="post-detail-meta">
            <div className="author-avatar-lg">{post.author?.name?.charAt(0).toUpperCase()}</div>
            <div>
              <h4 className="author-name">{post.author?.name}</h4>
              <span className="post-date">
                {new Date(post.createdAt).toLocaleDateString('en-US', {
                  weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
                })}
              </span>
            </div>
          </div>

          {isAuthor && (
            <div className="post-actions">
              <Link to={`/edit-post/${post._id}`} className="btn btn-outline btn-sm">Edit</Link>
            </div>
          )}
        </div>

        <h1 className="post-detail-title">{post.title}</h1>
        <div className="post-detail-body">{post.description}</div>

        <div className="post-reactions">
          <button
            className={`reaction-btn ${isLiked ? 'active-like' : ''}`}
            onClick={handleLike}
          >
            👍 <span>{post.likes?.length || 0}</span>
          </button>
          <button
            className={`reaction-btn ${isDisliked ? 'active-dislike' : ''}`}
            onClick={handleDislike}
          >
            👎 <span>{post.dislikes?.length || 0}</span>
          </button>
        </div>
      </article>

      <section className="comments-section">
        <h2 className="comments-title">Comments ({comments.length})</h2>

        {user ? (
          <form onSubmit={handleComment} className="comment-form">
            <div className="comment-input-wrap">
              <div className="comment-avatar">{user.name?.charAt(0).toUpperCase()}</div>
              <textarea
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows="3"
              />
            </div>
            <button type="submit" className="btn btn-primary btn-sm" disabled={actionLoading || !commentText.trim()}>
              {actionLoading ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        ) : (
          <div className="login-prompt">
            <Link to="/login">Login</Link> to leave a comment
          </div>
        )}

        <div className="comments-list">
          {comments.length === 0 ? (
            <p className="no-comments">No comments yet. Be the first to share your thoughts!</p>
          ) : (
            comments.map((comment) => (
              <div key={comment._id} className="comment-item">
                <div className="comment-header">
                  <div className="comment-avatar">{comment.author?.name?.charAt(0).toUpperCase()}</div>
                  <div className="comment-meta">
                    <span className="comment-author">{comment.author?.name}</span>
                    <span className="comment-date">
                      {new Date(comment.createdAt).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric', year: 'numeric'
                      })}
                    </span>
                  </div>
                  {user && (comment.author?._id === user._id) && (
                    <button
                      className="btn-delete-comment"
                      onClick={() => handleDeleteComment(comment._id)}
                      title="Delete comment"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default PostDetail;
