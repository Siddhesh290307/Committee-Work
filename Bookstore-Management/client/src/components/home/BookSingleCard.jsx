import { Link } from 'react-router-dom';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle, BiShow } from 'react-icons/bi';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineDelete } from 'react-icons/md';
import { useState } from 'react';
import BookModal from './BookModal';

const BookSingleCard = ({ book }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="
      bg-slate-800/60
      backdrop-blur-sm
      border border-slate-700
      rounded-2xl
      shadow-lg
      hover:shadow-2xl
      transition
      duration-300
      p-5
      m-4
      relative
      animate-fadeIn
    ">
      {/* Year Badge */}
      <h2 className="
        absolute top-3 right-3
        px-4 py-1
        bg-indigo-600/30 
        text-indigo-300
        text-sm
        font-medium
        rounded-full
        shadow-sm
      ">
        {book.year}
      </h2>

      {/* Book ID */}
      <h4 className="my-2 text-slate-400 text-sm tracking-wide">
        ID: {book._id}
      </h4>

      {/* Title */}
      <div className="flex items-center gap-x-3 mt-3">
        <PiBookOpenTextLight className="text-indigo-400 text-3xl" />
        <h2 className="text-lg font-semibold text-slate-100">{book.title}</h2>
      </div>

      {/* Author */}
      <div className="flex items-center gap-x-3 mt-2">
        <BiUserCircle className="text-indigo-400 text-3xl" />
        <h2 className="text-slate-300">{book.author}</h2>
      </div>

      {/* Action Icons */}
      <div className="flex justify-between items-center gap-x-4 mt-6 px-2">
        <BiShow
          className="text-3xl text-indigo-400 hover:text-indigo-200 cursor-pointer transition"
          onClick={() => setShowModal(true)}
        />

        <Link to={`/book/${book._id}`}>
          <BsInfoCircle className="text-2xl text-emerald-400 hover:text-emerald-200 transition" />
        </Link>

        <Link to={`/update/${book._id}`}>
          <AiOutlineEdit className="text-2xl text-amber-400 hover:text-amber-300 transition" />
        </Link>

        <Link to={`/delete/${book._id}`}>
          <MdOutlineDelete className="text-2xl text-red-400 hover:text-red-300 transition" />
        </Link>
      </div>

      {/* Modal */}
      {showModal && (
        <BookModal book={book} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
