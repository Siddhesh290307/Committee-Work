import { AiOutlineClose } from 'react-icons/ai';
import { PiBookOpenTextLight } from 'react-icons/pi';
import { BiUserCircle } from 'react-icons/bi';

const BookModal = ({ book, onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 
                 flex justify-center items-center animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-[600px] max-w-full h-[480px]
                   bg-[#0f1624]/70 backdrop-blur-2xl
                   border border-white/10
                   rounded-2xl shadow-2xl shadow-black/40
                   p-6 relative animate-slideUp"
      >
        {/* Close Button */}
        <AiOutlineClose
          className="absolute right-5 top-5 text-3xl 
                     text-gray-400 hover:text-red-400 transition cursor-pointer"
          onClick={onClose}
        />

        {/* Publish Year Tag */}
        <h2 className="w-fit px-4 py-1 bg-indigo-600/20 text-indigo-300 
                       rounded-full text-sm font-semibold shadow-sm">
          {book.publishYear}
        </h2>

        {/* Book ID */}
        <h4 className="my-2 text-gray-500 text-sm tracking-wide">
          ID: {book._id}
        </h4>

        {/* Book Title */}
        <div className="flex justify-start items-center gap-x-3 mt-3">
          <PiBookOpenTextLight className="text-indigo-400 text-3xl" />
          <h2 className="text-xl font-semibold text-gray-100">{book.title}</h2>
        </div>

        {/* Author */}
        <div className="flex justify-start items-center gap-x-3 mt-2">
          <BiUserCircle className="text-indigo-400 text-3xl" />
          <h2 className="text-lg text-gray-300">{book.author}</h2>
        </div>

        {/* Description Header */}
        <p className="mt-5 text-gray-400 text-sm leading-relaxed">
          Anything you want to show
        </p>

        {/* Description Body */}
        <p className="my-3 text-gray-300 text-sm leading-relaxed 
                      overflow-y-auto pr-2 h-[180px] scrollbar-thin 
                      scrollbar-thumb-gray-700 scrollbar-track-transparent">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni quia
          voluptatum sint. Nisi impedit libero eveniet cum vitae qui expedita
          necessitatibus assumenda laboriosam, facilis iste cumque a pariatur
          nesciunt cupiditate voluptas? Quis atque earum voluptate dolor nisi
          dolorum est? Deserunt placeat cumque quo dicta architecto, dolore
          vitae voluptate sequi repellat!
        </p>
      </div>
    </div>
  );
};

export default BookModal;
