import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";
import BackButton from "../components/BackButton";
import { useSnackbar } from "notistack";

const UpdateBook = () => {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [pages, setPages] = useState("");
  const [publisher, setPublisher] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    const fetchBook = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `https://bookstore-server-po8m.onrender.com/api/v1/book/${id}`
        );

        const { title, genre, author, year, pages, publisher } = res.data.data;

        setTitle(title);
        setGenre(genre);
        setAuthor(author);
        setYear(year);
        setPages(pages);
        setPublisher(publisher);

      } catch (error) {
        enqueueSnackbar("Error fetching book details", { variant: "error" });
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  const handleEditBook = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(
        `https://bookstore-server-po8m.onrender.com/api/v1/update/${id}`,
        { title, genre, author, year, pages, publisher }
      );

      enqueueSnackbar("Book updated successfully ✔️", { variant: "success" });
      navigate("/");

    } catch (error) {
      enqueueSnackbar("Error updating book", { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-[#0b0f19] to-[#111827] text-gray-200">
      <BackButton />

      <h1 className="text-4xl font-bold tracking-wide mb-8 text-white">
        Update Book
      </h1>

      <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-md rounded-2xl p-10 shadow-2xl border border-white/10">
        <form onSubmit={handleEditBook} className="space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Title" value={title} setValue={setTitle} />
            <InputField label="Genre" value={genre} setValue={setGenre} />
            <InputField label="Author" value={author} setValue={setAuthor} />
            <InputField label="Publish Year" value={year} setValue={setYear} />
            <InputField label="Pages" value={pages} setValue={setPages} />
            <InputField label="Publisher" value={publisher} setValue={setPublisher} />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 
                       text-white font-semibold py-3 rounded-xl
                       shadow-lg shadow-blue-900/40
                       transition-all duration-200 text-lg"
          >
            Update Book
          </button>

        </form>
      </div>
    </div>
  );
};

const InputField = ({ label, value, setValue }) => (
  <div className="flex flex-col">
    <label className="text-gray-300 font-medium mb-1 text-lg">{label}</label>
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="rounded-xl border border-white/10 bg-white/5
                 px-4 py-2.5 text-gray-100 placeholder-gray-500
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                 outline-none transition-all shadow-sm"
    />
  </div>
);

export default UpdateBook;
