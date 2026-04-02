import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/api';

const MyPosts = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const fetchMyPosts = async () => {
    try {
      const { data } = await API.get('/posts');
      setPosts(data.filter(p => p.author?._id === user._id));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) return;
    try {
      await API.delete(`/posts/${id}`);
      setPosts(posts.filter(p => p._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete');
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="my-posts-page">
      <div className="page-header">
        <h1>My Posts</h1>
        <Link to="/create-post" className="btn btn-primary">+ New Post</Link>
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">✍️</span>
          <h3>You haven't written any posts yet</h3>
          <p>Start sharing your thoughts with the world!</p>
          <Link to="/create-post" className="btn btn-primary">Create Your First Post</Link>
        </div>
      ) : (
        <div className="my-posts-list">
          {posts.map((post) => (
            <div key={post._id} className="my-post-item">
              <div className="my-post-info">
                <Link to={`/posts/${post._id}`} className="my-post-title">{post.title}</Link>
                <div className="my-post-meta">
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                  <span>👍 {post.likes?.length || 0}</span>
                  <span>👎 {post.dislikes?.length || 0}</span>
                </div>
              </div>
              <div className="my-post-actions">
                <Link to={`/edit-post/${post._id}`} className="btn btn-outline btn-sm">Edit</Link>
                <button onClick={() => handleDelete(post._id)} className="btn btn-danger btn-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPosts;
