import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      if (image) {
        formData.append('image', image);
      }

      await api.post('/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <div className="glass-panel">
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Create a New Post</h2>
        {error && <div className="text-danger mb-4" style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '0.8rem', borderRadius: '8px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input 
              type="text" 
              className="form-control" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="What's your post about?"
            />
          </div>
          
          <div className="form-group">
            <label>Image (Optional)</label>
            <input 
              type="file" 
              className="form-control" 
              onChange={handleImageChange}
              accept="image/*"
              style={{ background: 'transparent', padding: '0.5rem 0' }}
            />
            {imagePreview && (
              <div className="mt-2 text-center" style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', display: 'block' }} />
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea 
              className="form-control" 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              placeholder="Share your thoughts..."
            ></textarea>
          </div>
          
          <button type="submit" className="btn full-width" disabled={loading}>
            {loading ? 'Publishing Post...' : 'Publish Post'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
