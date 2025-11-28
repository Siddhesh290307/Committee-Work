import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import BackButton from '../components/BackButton';
import Spinner from '../components/Spinner';

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      try {
        const resp = await axios.get(`https://bookstore-server-po8m.onrender.com/api/v1/book/${id}`);
        setBook(resp.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const data = book?.data;

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">
      <BackButton />

      <h1 className="text-4xl font-bold text-gray-800 mb-6 tracking-wide">
        Book Details
      </h1>

      {loading ? (
        <Spinner />
      ) : (
        <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur shadow-xl border border-gray-200 rounded-2xl px-8 py-10 transition-all">
          {!data ? (
            <p className="text-gray-500 text-xl text-center">No data available</p>
          ) : (
            <>
              <Detail label="Title" value={data.title} />
              <Detail label="Genre" value={data.genre} />
              <Detail label="Author" value={data.author} />
              <Detail label="Publish Year" value={data.year} />
              <Detail label="Publisher" value={data.publisher} />
              <Detail 
                label="Last Updated" 
                value={new Date(data.updatedAt).toLocaleString()} 
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

const Detail = ({ label, value }) => (
  <div className="mb-6">
    <p className="text-gray-600 font-semibold text-lg">{label}:</p>
    <p className="text-gray-900 text-xl font-medium mt-1">
      {value || <span className="text-gray-400">Not provided</span>}
    </p>
  </div>
);

export default ShowBook;
