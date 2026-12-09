import { useEffect, useState } from 'react';
import './post.css';
import axios from 'axios';
import { FaArrowRight, FaBookOpen, FaCalendarAlt, FaExternalLinkAlt, FaTimes, FaUser } from 'react-icons/fa';
import CandleLoader from '../components/CandleLoader';
import placeholderImage from '../assets/placeholder.svg';
import { apiUrl, resolveMediaUrl } from '../config/api';

const Post = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(apiUrl('api/posts'));
        setPosts(response.data);
        setError(null);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setError("Failed to load posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Function to get the thumbnail from the video link
  const getThumbnailFromVideo = (link) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/(watch\?v=)?([a-zA-Z0-9_-]{11})/;
    const match = link.match(youtubeRegex);
    if (match) {
      const videoId = match[5];
      return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`; // Highest quality thumbnail
    }
    return placeholderImage; // Fallback image
  };

  // Function to format date
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div className="post-container">
        <h1>The Nard Journal</h1>
        <p className="post-subtitle">Craft notes on clean wax chemistry, wick care, and botanical scent composition.</p>
        <CandleLoader label="Unfolding The Nard Journal..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="post-container">
        <h1>The Nard Journal</h1>
        <p className="post-subtitle">Craft notes on clean wax chemistry, wick care, and botanical scent composition.</p>
        <div className="no-posts">
          <FaBookOpen className="no-posts-icon" />
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="post-container">
      <h1>The Nard Journal</h1>
      <p className="post-subtitle">Craft notes on clean wax chemistry, wick care, and botanical scent composition.</p>
      <div className="post-grid">
        {posts.length > 0 ? posts.map((post) => (
          <article key={post.id} className="post-card">
            <img 
              src={post.media && post.media.trim() !== '' ? resolveMediaUrl(post.media, placeholderImage) : getThumbnailFromVideo(post.link)} 
              alt={post.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = placeholderImage;
              }}
            />
            <div className="post-content">
              <div>
                <h2>{post.title}</h2>
                <p className="post-meta">
                  <FaUser aria-hidden="true" />
                  <span>{post.author || 'Nard Studio'}</span>
                  <FaCalendarAlt aria-hidden="true" />
                  <span>{formatDate(post.created_at)}</span>
                </p>
                <p className="post-description">{post.short_description}</p>
              </div>
              <div className="post-card-actions">
                <button
                  type="button"
                  className="read-article-button"
                  onClick={() => setSelectedPost(post)}
                >
                  Read Journal
                  <FaBookOpen aria-hidden="true" />
                </button>
                <a 
                  href={post.link} 
                  className="view-post-button" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Source
                  <FaArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        )) : (
          <div className="no-posts">
            <FaBookOpen className="no-posts-icon" />
            <p>No journal articles available at the moment. Check back soon for studio dispatches.</p>
          </div>
        )}
      </div>

      {selectedPost && (
        <div className="post-modal-overlay" onClick={() => setSelectedPost(null)}>
          <div className="post-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="post-modal-close"
              onClick={() => setSelectedPost(null)}
              aria-label="Close journal article"
            >
              <FaTimes aria-hidden="true" />
            </button>
            <div className="post-modal-media">
              <img
                src={selectedPost.media && selectedPost.media.trim() !== '' ? resolveMediaUrl(selectedPost.media, placeholderImage) : getThumbnailFromVideo(selectedPost.link)}
                alt={selectedPost.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = placeholderImage;
                }}
              />
            </div>
            <div className="post-modal-body">
              <p className="post-meta">
                <FaUser aria-hidden="true" />
                <span>{selectedPost.author || 'Nard Studio'}</span>
                <FaCalendarAlt aria-hidden="true" />
                <span>{formatDate(selectedPost.created_at)}</span>
              </p>
              <h2>{selectedPost.title}</h2>
              <div className="post-modal-paragraphs">
                {(selectedPost.short_description || '')
                  .split(/\n+/)
                  .filter(Boolean)
                  .map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
              </div>
              <div className="post-modal-footer">
                <a
                  href={selectedPost.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-post-button"
                >
                  Read Original Reference Article
                  <FaExternalLinkAlt aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;
