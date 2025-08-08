import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

export default function Comments({ postSlug }) {
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  // Cargar comentarios
  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('post_slug', postSlug)
      .order('created_at', { ascending: true });
    if (error) {
      console.error(error);
      return;
    }
    setComments(data);
  };

  useEffect(() => {
    fetchComments();
  }, [postSlug]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);

    const { error } = await supabase
      .from('comments')
      .insert([{ post_slug: postSlug, content: input }]);
    if (error) {
      console.error('Error al añadir comentario:', error);
    } else {
      setInput('');
      fetchComments();
    }
    setLoading(false);
  };

  return (
    <section className="mt-8">
      <h3 className="text-lg font-semibold mb-2">Comentarios</h3>
      <form onSubmit={handleSubmit} className="mb-4">
        <textarea
          className="w-full p-2 border rounded resize-none"
          rows="3"
          placeholder="Escribe tu comentario..."
          value={input}
          onChange={e => setInput(e.target.value)}
          aria-label="Escribir comentario"
          disabled={loading}
        />
        <button
          type="submit"
          className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-blue-400"
          disabled={loading}
        >
          Enviar
        </button>
      </form>
      <div>
        {comments.length === 0 ? (
          <p>No hay comentarios aún.</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="border-b py-2">
              <p>{comment.content}</p>
              <small className="text-gray-500 text-sm">
                {new Date(comment.created_at).toLocaleString()}
              </small>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
