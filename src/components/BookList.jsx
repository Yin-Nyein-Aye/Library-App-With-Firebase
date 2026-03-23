import bookImg from "../assets/book.jpg";
import { Link, useLocation } from "react-router";
import useTheme from "../hooks/useTheme";
import trashIcon from "../assets/trash.svg";
import editIcon from "../assets/edit.svg";
import useFirestore from "../hooks/useFirestore";
import { useContext } from "react";
import { AuthContext } from "../contexts/authContext";
import ChatUI from "./ChatUI";

export default function BookList() {
  let location = useLocation();
  let params = new URLSearchParams(location.search);
  let search = params.get("search");
  let { user } = useContext(AuthContext);

  let { getCollection, deleteDocument } = useFirestore();
  let {
    error,
    data: books,
    loading,
  } = getCollection("books", ["uid", "==", user.uid]);

  let { isDark } = useTheme();

  let deleteBook = async (e, id) => {
    e.preventDefault();
    deleteDocument("books", id);
  };

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      {loading && <p>Loading ... </p>}
      {!!books && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 my-4">
          {books.map((book) => (
            <Link to={`/books/${book.id}`} key={book.id}>
              <div
                className={`group relative flex flex-col rounded-xl overflow-hidden shadow-md transform transition duration-300 hover:scale-105 hover:shadow-xl ${
                  isDark
                    ? "bg-gray-900 text-white border border-indigo-600"
                    : "bg-white"
                }`}
              >
                {/* Book image */}
                <img
                  src={bookImg}
                  alt={book.title}
                  className="w-full h-40 sm:h-48 md:h-56 object-cover group-hover:opacity-90 transition duration-300"
                />

                {/* Content */}
                <div className="p-4 flex flex-col flex-1">
                  <h1 className="font-bold text-lg truncate">{book.title}</h1>
                  <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 mt-1">
                    {book.description}
                  </p>

                  {/* Categories */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {book.categories.map((genre) => (
                      <span
                        key={genre}
                        className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium shadow-sm"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col sm:flex-row justify-between items-center gap-2 mt-4">
                    <Link
                      to={`/edit/${book.id}`}
                      className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 transition"
                    >
                      <img src={editIcon} alt="Edit" className="w-5 h-5" />
                      <span className="text-sm">Edit</span>
                    </Link>
                    <button
                      onClick={(e) => deleteBook(e, book.id)}
                      className="flex items-center gap-1 text-red-500 hover:text-red-700 transition"
                    >
                      <img src={trashIcon} alt="Delete" className="w-5 h-5" />
                      <span className="text-sm">Delete</span>
                    </button>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
              </div>
            </Link>
          ))}
        </div>
      )}
      <ChatUI />
      {books && !books.length && (
        <p className="text-center text-xl text-gray-500">
          Search Result Not Found!
        </p>
      )}
    </div>
  );
}
