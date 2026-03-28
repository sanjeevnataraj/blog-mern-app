import React, { useState, useEffect } from 'react';
import api from '../services/api';
import PostCard from '../components/PostCard';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await api.get('/posts');
        setPosts(data);
      } catch (err) {
        setError('Failed to fetch posts.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <div className="text-center mt-4">Loading posts...</div>;
  if (error) return <div className="text-center text-danger mt-4">{error}</div>;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Latest Feeds</h1>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {posts.length === 0 ? (
          <div className="text-center text-muted glass-panel py-5">
            No posts yet. Be the first to create one!
          </div>
        ) : (
          posts.map(post => (
            <PostCard key={post._id} post={post} />
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
