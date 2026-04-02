import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/api';

const AdminDashboard = () => {
  const { user: currentUser } = useAuth();
  const [tab, setTab] = useState('stats');
  const [stats, setStats] = useState({
    totalUsers: 0, totalPosts: 0, totalComments: 0, totalAdmins: 0,
    recentUsers: [], recentPosts: [], recentComments: []
  });
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await API.get('/admin/stats');
      setStats(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/admin/users');
      setUsers(data);
    } catch (err) { console.error(err); }
  };

  const fetchPosts = async () => {
    try {
      const { data } = await API.get('/admin/posts');
      setPosts(data);
    } catch (err) { console.error(err); }
  };

  const fetchComments = async () => {
    try {
      const { data } = await API.get('/admin/comments');
      setComments(data);
    } catch (err) { console.error(err); }
  };

  const handleTabChange = (newTab) => {
    setTab(newTab);
    if (newTab === 'users' && users.length === 0) fetchUsers();
    if (newTab === 'posts' && posts.length === 0) fetchPosts();
    if (newTab === 'comments' && comments.length === 0) fetchComments();
  };

  const toggleRole = async (id) => {
    const targetUser = users.find(u => u._id === id);
    const action = targetUser?.role === 'admin' ? 'revoke admin from' : 'make admin';
    if (!window.confirm(`Are you sure you want to ${action} ${targetUser?.name}?`)) return;
    try {
      const { data } = await API.patch(`/admin/users/${id}/role`);
      setUsers(users.map(u => u._id === id ? { ...u, role: data.user.role } : u));
      fetchStats();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update role');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user and all their data?')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      setUsers(users.filter(u => u._id !== id));
      fetchStats();
    } catch (err) { alert('Failed to delete user'); }
  };

  const deletePost = async (id) => {
    if (!window.confirm('Delete this post and its comments?')) return;
    try {
      await API.delete(`/admin/posts/${id}`);
      setPosts(posts.filter(p => p._id !== id));
      fetchStats();
    } catch (err) { alert('Failed to delete post'); }
  };

  const deleteComment = async (id) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await API.delete(`/admin/comments/${id}`);
      setComments(comments.filter(c => c._id !== id));
      fetchStats();
    } catch (err) { alert('Failed to delete comment'); }
  };

  const timeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days}d ago`;
    return new Date(date).toLocaleDateString();
  };

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;

  return (
    <div className="admin-page">
      <h1 className="admin-title">Admin Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card stat-users">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <span className="stat-number">{stats.totalUsers}</span>
            <span className="stat-label">Users</span>
          </div>
        </div>
        <div className="stat-card stat-posts">
          <div className="stat-icon">📝</div>
          <div className="stat-info">
            <span className="stat-number">{stats.totalPosts}</span>
            <span className="stat-label">Posts</span>
          </div>
        </div>
        <div className="stat-card stat-comments">
          <div className="stat-icon">💬</div>
          <div className="stat-info">
            <span className="stat-number">{stats.totalComments}</span>
            <span className="stat-label">Comments</span>
          </div>
        </div>
      </div>

      <div className="admin-tabs">
        <button className={`tab-btn ${tab === 'stats' ? 'active' : ''}`} onClick={() => handleTabChange('stats')}>Overview</button>
        <button className={`tab-btn ${tab === 'users' ? 'active' : ''}`} onClick={() => handleTabChange('users')}>Users</button>
        <button className={`tab-btn ${tab === 'posts' ? 'active' : ''}`} onClick={() => handleTabChange('posts')}>Posts</button>
        <button className={`tab-btn ${tab === 'comments' ? 'active' : ''}`} onClick={() => handleTabChange('comments')}>Comments</button>
      </div>

      <div className="admin-content">
        {tab === 'stats' && (
          <div className="overview-section">
            {/* Quick info bar */}
            <div className="overview-info-bar">
              <div className="info-bar-item">
                <span className="info-bar-icon">🛡️</span>
                <span className="info-bar-text"><strong>{stats.totalAdmins}</strong> Admin{stats.totalAdmins !== 1 ? 's' : ''}</span>
              </div>
              <div className="info-bar-item">
                <span className="info-bar-icon">👤</span>
                <span className="info-bar-text"><strong>{stats.totalUsers - stats.totalAdmins}</strong> Regular User{(stats.totalUsers - stats.totalAdmins) !== 1 ? 's' : ''}</span>
              </div>
              <div className="info-bar-item">
                <span className="info-bar-icon">📊</span>
                <span className="info-bar-text"><strong>{stats.totalPosts > 0 ? (stats.totalComments / stats.totalPosts).toFixed(1) : 0}</strong> Comments/Post</span>
              </div>
            </div>

            {/* Recent activity panels */}
            <div className="overview-grid">
              {/* Recent Users */}
              <div className="overview-card">
                <div className="overview-card-header">
                  <h3>👥 Recent Users</h3>
                  <button className="btn btn-outline btn-sm" onClick={() => handleTabChange('users')}>View All</button>
                </div>
                <div className="overview-card-body">
                  {stats.recentUsers.length === 0 ? (
                    <p className="overview-empty">No users yet</p>
                  ) : (
                    stats.recentUsers.map(u => (
                      <div className="overview-activity-item" key={u._id}>
                        <div className="overview-activity-avatar">{u.name.charAt(0).toUpperCase()}</div>
                        <div className="overview-activity-info">
                          <span className="overview-activity-name">{u.name}</span>
                          <span className="overview-activity-detail">{u.email}</span>
                        </div>
                        <div className="overview-activity-meta">
                          <span className={`role-badge ${u.role}`}>{u.role}</span>
                          <span className="overview-activity-time">{timeAgo(u.createdAt)}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Recent Posts */}
              <div className="overview-card">
                <div className="overview-card-header">
                  <h3>📝 Recent Posts</h3>
                  <button className="btn btn-outline btn-sm" onClick={() => handleTabChange('posts')}>View All</button>
                </div>
                <div className="overview-card-body">
                  {stats.recentPosts.length === 0 ? (
                    <p className="overview-empty">No posts yet</p>
                  ) : (
                    stats.recentPosts.map(p => (
                      <div className="overview-activity-item" key={p._id}>
                        <div className="overview-activity-avatar">📄</div>
                        <div className="overview-activity-info">
                          <span className="overview-activity-name">{p.title}</span>
                          <span className="overview-activity-detail">by {p.author?.name || 'Unknown'}</span>
                        </div>
                        <span className="overview-activity-time">{timeAgo(p.createdAt)}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Recent Comments */}
              <div className="overview-card">
                <div className="overview-card-header">
                  <h3>💬 Recent Comments</h3>
                  <button className="btn btn-outline btn-sm" onClick={() => handleTabChange('comments')}>View All</button>
                </div>
                <div className="overview-card-body">
                  {stats.recentComments.length === 0 ? (
                    <p className="overview-empty">No comments yet</p>
                  ) : (
                    stats.recentComments.map(c => (
                      <div className="overview-activity-item" key={c._id}>
                        <div className="overview-activity-avatar">💭</div>
                        <div className="overview-activity-info">
                          <span className="overview-activity-name">{c.text?.substring(0, 50)}{c.text?.length > 50 ? '...' : ''}</span>
                          <span className="overview-activity-detail">{c.author?.name} on "{c.post?.title?.substring(0, 30)}"</span>
                        </div>
                        <span className="overview-activity-time">{timeAgo(c.createdAt)}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className={`role-badge ${u.role}`}>{u.role}</span></td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="admin-action-btns">
                        {u._id !== currentUser?._id && (
                          <>
                            <button
                              className={`btn btn-sm ${u.role === 'admin' ? 'btn-outline btn-revoke' : 'btn-promote'}`}
                              onClick={() => toggleRole(u._id)}
                            >
                              {u.role === 'admin' ? '⬇ Revoke Admin' : '⬆ Make Admin'}
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}>Delete</button>
                          </>
                        )}
                        {u._id === currentUser?._id && (
                          <span className="you-badge">You</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'posts' && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Likes</th>
                  <th>Dislikes</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map(p => (
                  <tr key={p._id}>
                    <td className="td-title">{p.title}</td>
                    <td>{p.author?.name}</td>
                    <td>{p.likes?.length || 0}</td>
                    <td>{p.dislikes?.length || 0}</td>
                    <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => deletePost(p._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'comments' && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Comment</th>
                  <th>Author</th>
                  <th>Post</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {comments.map(c => (
                  <tr key={c._id}>
                    <td className="td-comment">{c.text?.substring(0, 80)}{c.text?.length > 80 ? '...' : ''}</td>
                    <td>{c.author?.name}</td>
                    <td>{c.post?.title?.substring(0, 40)}</td>
                    <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteComment(c._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
