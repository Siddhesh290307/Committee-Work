import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Spinner from '../components/Spinner';
import BackButton from '../components/BackButton';
import { useSnackbar } from 'notistack';

const DeleteBook = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  const handleDeleteBook = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.delete(`https://bookstore-server-po8m.onrender.com/api/v1/delete/${id}`);
      enqueueSnackbar('📕 Book deleted successfully!', { variant: 'success' });
      navigate('/');
    } catch (error) {
      enqueueSnackbar('❌ Error deleting book', { variant: 'error' });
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
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 transition-all duration-300 hover:shadow-[0_0_35px_rgba(255,0,0,0.4)]">
        <h1 className="text-4xl font-bold text-center text-red-400 drop-shadow mb-6">
          Delete Book
        </h1>

        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : (
          <>
            <p className="text-lg text-center mb-8 text-gray-300">
              Are you sure you want to permanently delete this book?
            </p>

            <div className="bg-black/20 border border-red-500/30 p-4 rounded-lg text-center mb-8">
              <span className="text-gray-300">Book ID:</span>{' '}
              <span className="text-red-400 font-semibold">{id}</span>
            </div>

            <button
              onClick={handleDeleteBook}
              className="w-full py-3 rounded-lg bg-red-600 text-white font-semibold text-lg shadow-lg hover:bg-red-700 hover:shadow-[0_0_20px_rgba(255,50,50,0.5)] active:scale-95 transition-all"
            >
              Delete Permanently
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default DeleteBook;
