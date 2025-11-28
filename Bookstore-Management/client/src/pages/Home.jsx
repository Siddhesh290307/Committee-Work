import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Spinner from '../components/Spinner';
import { MdOutlineAddBox } from 'react-icons/md';
import BooksCard from '../components/home/BooksCard';
import BooksTable from '../components/home/BooksTable';
import Shuffle from './Shuffle';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState('card');

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        const res = await axios.get('https://bookstore-server-po8m.onrender.com/api/v1/allbooks');
        setBooks(res.data.data);
      } catch (error) {
        console.error('Error fetching books:', error);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-[#0a0a0f] to-[#1b1b27] text-gray-200">

      {/* Header */}
      <header className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-bold tracking-tight text-white drop-shadow">
           <Shuffle
  text="BOOK STORE"
  shuffleDirection="right"
  duration={0.25}
  animationMode="evenodd"
  shuffleTimes={1}
  ease="power3.out"
  stagger={0.03}
  threshold={0.1}
  triggerOnce={true}
  triggerOnHover={true}
  respectReducedMotion={true}
/>
          
        </h2>

        <Link to="/create">
          <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-xl text-white font-semibold shadow-lg hover:shadow-[0_0_20px_rgba(0,255,100,0.4)] transition">
            <MdOutlineAddBox className="text-2xl" />
            Add Book
          </button>
        </Link>
      </header>

      {/* Toggle Buttons */}
      <div className="flex justify-center items-center gap-4 mb-8">
        <button
          onClick={() => setShowType('table')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            showType === 'table'
              ? 'bg-sky-600 text-white shadow-lg shadow-sky-700/40'
              : 'bg-sky-400 hover:bg-sky-500 text-white'
          }`}
        >
          Table View
        </button>

        <button
          onClick={() => setShowType('card')}
          className={`px-4 py-2 rounded-lg font-semibold transition-all ${
            showType === 'card'
              ? 'bg-sky-600 text-white shadow-lg shadow-sky-700/40'
              : 'bg-sky-400 hover:bg-sky-500 text-white'
          }`}
        >
          Card View
        </button>
      </div>

      {/* Content Section */}
      <div className="mt-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner />
          </div>
        ) : showType === 'card' ? (
          <div className="backdrop-blur-md border border-white/10 bg-white/5 p-4 rounded-xl shadow-xl">
            <BooksCard books={books} />
          </div>
        ) : (
          <div className="backdrop-blur-md border border-white/10 bg-white/5 p-4 rounded-xl shadow-xl overflow-x-auto">
            <BooksTable books={books} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
