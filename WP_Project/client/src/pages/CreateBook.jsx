import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import BackButton from '../components/BackButton';

const CreateBook = () => {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [author, setAuthor] = useState('');
  const [year, setYear] = useState('');
  const [pages, setPages] = useState('');
  const [publisher, setPublisher] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post('https://bookstore-server-po8m.onrender.com/api/v1/create', {
        title,
        genre,
        author,
        year,
        pages,
        publisher,
      });

      enqueueSnackbar('📚 Book created successfully!', { variant: 'success' });
      navigate('/');
    } catch (error) {
      enqueueSnackbar('❌ Error creating book', { variant: 'error' });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0a0a0f] to-[#1c1c28] p-6 text-gray-200">

      {/* Back Button */}
      <div className="absolute top-6 left-6">
        <BackButton />
      </div>

      {/* Card */}
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 transition-all duration-300 hover:shadow-[0_0_35px_rgba(0,149,255,0.4)]">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-400 drop-shadow-md">
          Create New Book
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            ['Title', title, setTitle],
            ['Genre', genre, setGenre],
            ['Author', author, setAuthor],
            ['Publish Year', year, setYear],
            ['Pages', pages, setPages],
            ['Publisher', publisher, setPublisher],
          ].map(([label, value, setter]) => (
            <div key={label}>
              <label
                className="block text-gray-300 font-medium mb-1"
                htmlFor={label.toLowerCase()}
              >
                {label}
              </label>
              <input
                id={label.toLowerCase()}
                type="text"
                value={value}
                required
                onChange={(e) => setter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-[#1f1f2e] border border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-100 placeholder-gray-400 transition"
                placeholder={`Enter ${label}...`}
              />
            </div>
          ))}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold text-lg shadow-lg hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(0,149,255,0.5)] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating...' : 'Create Book'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBook;
