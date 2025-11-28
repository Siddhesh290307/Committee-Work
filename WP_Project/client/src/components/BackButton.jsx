import { Link } from 'react-router-dom';
import { BsArrowLeft } from 'react-icons/bs';

const BackButton = ({ destination = '/' }) => {
  return (
    <div className="flex">
      <Link
        to={destination}
        className="
          bg-slate-800/70
          backdrop-blur-md
          border border-slate-700
          text-slate-200
          px-4 py-2
          rounded-xl
          w-fit
          flex items-center
          hover:bg-slate-700/70
          hover:border-slate-500
          hover:text-white
          transition-all
          duration-200
          shadow-md
        "
      >
        <BsArrowLeft className="text-2xl" />
      </Link>
    </div>
  );
};

export default BackButton;
