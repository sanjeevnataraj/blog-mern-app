import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import api from '../services/api';

const EditPost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [retainImage, setRetainImage] = useState('true');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  useEffect(() => {
    // Determine post to edit from route state or we could fetch it
    // For simplicity, we rely on the state passed from PostCard
    if (location.state && location.state.post) {
      const { post } = location.state;
      setTitle(post.title);
      setContent(post.content);
      if (post.image_url) {
        setImagePreview(post.image_url);
      }
    } else {
      // If accessed directly via URL, redirect back to home
      // In a full app, you'd fetch the post by id here
      navigate('/');
    }
  }, [location, navigate]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
      setRetainImage('false'); // Replacing existing image
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setImagePreview('');
    setRetainImage('false'); // Removing image fully
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('content', content);
      formData.append('retain_image', retainImage);
      if (image) {
        formData.append('image', image);
      }

      await api.put(`/posts/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post');
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <div className="glass-panel">
        <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Edit Post</h2>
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
            />
          </div>
          
          <div className="form-group">
            <label>Update Image</label>
            <input 
              type="file" 
              className="form-control" 
              onChange={handleImageChange}
              accept="image/*"
              style={{ background: 'transparent', padding: '0.5rem 0' }}
            />
            {imagePreview && (
              <div className="mt-2" style={{ textAlign: 'center' }}>
                <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border)', marginBottom: '0.5rem' }}>
                  <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', display: 'block' }} />
                </div>
                <button type="button" onClick={handleRemoveImage} className="btn-outline" style={{ fontSize: '0.8rem', padding: '0.3rem 0.6rem', border: 'none', color: '#ef4444' }}>
                  Remove Image
                </button>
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
            ></textarea>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="button" onClick={() => navigate('/')} className="btn btn-outline full-width" disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn full-width" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPost;
