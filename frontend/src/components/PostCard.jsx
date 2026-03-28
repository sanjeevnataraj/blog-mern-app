import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const PostCard = ({ post }) => {
  const { user } = useContext(AuthContext);
  const isAuthor = user && user._id === post.author;

  return (
    <div className="post-card glass-panel" style={{ marginBottom: '2rem' }}>
      <div className="post-header" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <div className="avatar" style={{
            width: '40px', height: '40px', borderRadius: '50%', 
            background: 'linear-gradient(135deg, #6366f1, #c084fc)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 'bold', color: 'white'
          }}>
            {post.authorName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-main)' }}>{post.authorName}</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {new Date(post.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        {isAuthor && (
          <Link 
            to={`/edit/${post._id}`} 
            state={{ post }} 
            className="btn btn-outline" 
            style={{ padding: '0.3rem 0.8rem', fontSize: '0.85rem' }}
          >
            Edit
          </Link>
        )}
      </div>
      
      <h2 style={{ marginBottom: '1rem', color: 'var(--primary)', fontSize: '1.5rem' }}>{post.title}</h2>
      
      {post.image_url && (
        <div style={{ marginBottom: '1.5rem', borderRadius: '8px', overflow: 'hidden' }}>
          <img 
            src={post.image_url} 
            alt={post.title} 
            style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', display: 'block' }}
          />
        </div>
      )}
      
      <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
        {post.content}
      </p>
    </div>
  );
};

export default PostCard;
