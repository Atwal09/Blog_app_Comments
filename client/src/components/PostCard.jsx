import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  const truncate = (text, len) => text.length > len ? text.substring(0, len) + '...' : text;

  return (
    <div className="post-card">
      <div className="post-card-header">
        <div className="post-author-avatar">
          {post.author?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="post-meta">
          <span className="post-author-name">{post.author?.name}</span>
          <span className="post-date">
            {new Date(post.createdAt).toLocaleDateString('en-US', {
              month: 'short', day: 'numeric', year: 'numeric'
            })}
          </span>
        </div>
      </div>

      <h3 className="post-card-title">{post.title}</h3>
      <p className="post-card-desc">{truncate(post.description, 150)}</p>

      <div className="post-card-footer">
        <div className="post-stats">
          <span className="stat-item like">👍 {post.likes?.length || 0}</span>
          <span className="stat-item dislike">👎 {post.dislikes?.length || 0}</span>
        </div>
        <Link to={`/posts/${post._id}`} className="btn-read-more">
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default PostCard;
