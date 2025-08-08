import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';


const BUTTER_API_TOKEN = import.meta.env.VITE_BUTTER_CMS_API_KEY;

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [filteredPosts, setFilteredPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await axios.get(`https://api.buttercms.com/v2/posts/?auth_token=${BUTTER_API_TOKEN}`);
        setPosts(res.data.data);
        setFilteredPosts(res.data.data);
      } catch (error) {
        console.error('Error al obtener posts:', error);
      }
    }
    fetchPosts();
  }, []);

  useEffect(() => {
    const filtered = posts.filter(post =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredPosts(filtered);
  }, [search, posts]);

  return (
    <>
      <input
        type="text"
        placeholder="Buscar posts..."
        className="w-full p-2 border border-gray-300 rounded mb-6"
        value={search}
        onChange={e => setSearch(e.target.value)}
        aria-label="Buscador de posts"
      />

      {filteredPosts.length === 0 ? (
        <p>No hay posts que coincidan con la búsqueda.</p>
      ) : (
        <ul className="space-y-6">
          {filteredPosts.map(post => (
            <motion.li
              key={post.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="border rounded p-4 hover:shadow-lg transition"
            >
              <Link to={`/post/${post.slug}`}>
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                {post.featured_image && (
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full max-h-48 object-cover rounded mb-2"
                  />
                )}
                <p className="text-gray-600 line-clamp-3">{post.summary || ''}</p>
              </Link>
            </motion.li>
          ))}
        </ul>
      )}
    </>
  );
}
