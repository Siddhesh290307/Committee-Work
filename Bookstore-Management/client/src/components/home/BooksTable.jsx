import React from 'react';
import { AiOutlineEdit } from 'react-icons/ai';
import { FaInfoCircle } from 'react-icons/fa';
import { MdOutlineDelete } from 'react-icons/md';
import { Link } from 'react-router-dom';

const BooksTable = ({ books }) => {
  return (
    <div className="overflow-x-auto rounded-2xl shadow-xl bg-slate-800/60 backdrop-blur-md border border-slate-700 p-4">
      <table className="w-full border-collapse text-slate-200">
        
        {/* Table Header */}
        <thead>
          <tr className="bg-slate-900/60 text-indigo-300 text-sm uppercase tracking-wide">
            <th className="px-4 py-3 border border-slate-700 rounded-l-xl">No</th>
            <th className="px-4 py-3 border border-slate-700">Title</th>
            <th className="px-4 py-3 border border-slate-700 max-md:hidden">Genre</th>
            <th className="px-4 py-3 border border-slate-700 max-md:hidden">Author</th>
            <th className="px-4 py-3 border border-slate-700">Year</th>
            <th className="px-4 py-3 border border-slate-700 max-md:hidden">Pages</th>
            <th className="px-4 py-3 border border-slate-700 max-md:hidden">Publisher</th>
            <th className="px-4 py-3 border border-slate-700 rounded-r-xl">Actions</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {books.map((book, index) => (
            <tr
              key={book._id}
              className="hover:bg-slate-700/40 transition duration-200 text-slate-300"
            >
              <td className="px-4 py-3 border border-slate-700 text-center font-medium">
                {index + 1}
              </td>

              <td className="px-4 py-3 border border-slate-700">
                {book.title}
              </td>

              <td className="px-4 py-3 border border-slate-700 max-md:hidden">
                {book.genre}
              </td>

              <td className="px-4 py-3 border border-slate-700 max-md:hidden">
                {book.author}
              </td>

              <td className="px-4 py-3 border border-slate-700 text-center">
                {book.year}
              </td>

              <td className="px-4 py-3 border border-slate-700 max-md:hidden">
                {book.pages}
              </td>

              <td className="px-4 py-3 border border-slate-700 max-md:hidden">
                {book.publisher}
              </td>

              {/* Action Buttons */}
              <td className="px-4 py-3 border border-slate-700 text-center flex justify-center gap-5">
                <Link to={`/update/${book._id}`}>
                  <AiOutlineEdit className="text-2xl text-indigo-400 hover:text-indigo-200 transition" />
                </Link>

                <Link to={`/book/${book._id}`}>
                  <FaInfoCircle className="text-2xl text-emerald-400 hover:text-emerald-200 transition" />
                </Link>

                <Link to={`/delete/${book._id}`}>
                  <MdOutlineDelete className="text-2xl text-red-400 hover:text-red-300 transition" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default BooksTable;
