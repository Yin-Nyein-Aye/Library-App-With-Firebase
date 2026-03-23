import { useContext } from "react";
import { Link, useParams } from "react-router";
import bookImg from "../assets/book.jpg";
import useTheme from "../hooks/useTheme";
import editIcon from "../assets/edit.svg";
import useFirestore from "../hooks/useFirestore";
import { AuthContext } from "../contexts/authContext";

export default function BookDetails() {
  const { id } = useParams();
  const { isDark } = useTheme();
  const { user } = useContext(AuthContext);

  const { getDocument } = useFirestore();
  const { error, data: book, loading } = getDocument("books", id);

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div
      className={`max-w-6xl mx-auto px-4 py-8 ${isDark ? "text-white" : "text-gray-900"}`}
    >
      {loading && <p>Loading ...</p>}

      {book && (
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Book Image */}
          <div className="flex justify-center">
            <img
              src={bookImg}
              alt={book.title}
              className="w-3/4 rounded-xl shadow-lg transform transition duration-500 hover:scale-105"
            />
          </div>

          {/* Book Info */}
          <div className="space-y-5">
            <h1 className="font-bold text-3xl md:text-4xl">{book.title}</h1>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {book.categories.map((c) => (
                <span
                  key={c}
                  className="bg-gradient-to-r from-indigo-500 to-blue-600 px-3 py-1 rounded-full text-white text-sm shadow-sm"
                >
                  {c}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="leading-relaxed text-gray-600 dark:text-gray-300">
              {book.description}
            </p>

            {/* Edit Button */}
            <Link
              to={`/edit/${book.id}`}
              className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-indigo-700 transition"
            >
              <img src={editIcon} alt="Edit" className="w-5 h-5" />
              <span>Edit Book</span>
            </Link>
          </div>
        </div>
      )}

      {/* Notes Section */}
      <div className="mt-10">
        <h3 className="font-bold text-xl text-indigo-600 mb-4 text-center">
          My Note
        </h3>
        <textarea
          className="w-full p-4 rounded-lg shadow-md border border-gray-300 dark:border-gray-700 focus:outline-none transition"
          rows={5}
          placeholder="Write your personal note here..."
        ></textarea>
        <div className="flex justify-end mt-3">
          <button className="bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:scale-105 transition-transform">
            Add Note
          </button>
        </div>

        {/* Example Note Card */}
        <div className="mt-6 p-5 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <div className="flex items-center gap-3">
            <img
              src="https://img.freepik.com/premium-photo/cartoon-girl-with-long-black-hair-wearing-blue-dress-sneakers_1034043-113815.jpg?semt=ais_user_personalization&w=740&q=80"
              alt="User"
              className="w-12 h-12 rounded-full border-2 border-indigo-500"
            />
            <div>
              <h3 className="font-semibold">{user.email}</h3>
              <div className="text-sm text-gray-400">20.6.2024</div>
            </div>
          </div>
          <p className="mt-3 text-gray-700 dark:text-gray-300 leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi soluta
            iusto culpa illum! Porro, voluptatem! Nam possimus incidunt commodi
            mollitia consectetur delectus veniam.
          </p>
        </div>
      </div>
    </div>
  );
}
