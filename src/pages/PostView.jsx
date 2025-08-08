import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import parse from 'html-react-parser';
import Comments from '../components/Comments';

const BUTTER_API_TOKEN = 'TU_API_PUBLICA_BUTTERCMS'; // Reemplaza aquí

export default function PostView() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPost() {
      try {
        const res = await axios.get(`https://api.buttercms.com/v2/posts/${slug}/?auth_token=${BUTTER_API_TOKEN}`);
        setPost(res.data.data);
      } catch (error) {
        console.error('Error al cargar el post:', error);
        setPost(null);
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [slug]);

  if (loading) return <p>Cargando...</p>;
  if (!post) return <p>Post no encontrado</p>;

  return (
    <article className="prose max-w-none mx-auto">
      <h1>{post.title}</h1>
      {post.featured_image && (
        <img
          src={post.featured_image}
          alt={post.title}
          className="w-full max-h-96 object-cover rounded mb-6"
        />
      )}
      <div>{parse(post.body || '')}</div>

      {/* Componente de comentarios usando Supabase */}
      <Comments postSlug={slug} />
    </article>
  );
}
