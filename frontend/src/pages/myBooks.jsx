import { useEffect, useState } from 'react';
import { UserContext } from '../utils/userContext';
import { useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const MyBooks = () => {
    const [myBooks, setMyBooks] = useState([]);
    const [error, setError] = useState(null);
    const { user } = useContext(UserContext);

    const navigateTo = useNavigate();
    useEffect(() => {
        const fetchMyBooks = async () => {
            if (!user) return;

            try {
                const response = await axios.get('http://localhost:5000/books/myBooks', {withCredentials: true});
                console.log(response);
                setMyBooks(response.data);
            } catch (err) {
                //console.log('Error fetching borrowed books:', err);
                setError(err.response.data.message);
            }
        };

        fetchMyBooks();
    }, [user]);

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    const handleReturn = async (bookId) => {
        try {
          const response = await axios.post(
            "http://localhost:5000/books/returnBook", 
            { bookId }, 
            { withCredentials: true }
          );
          alert(response.data.message);
          window.location.reload();
          } catch (err) {
          //console.log("Error returning book:", err);
          setError(err.response.data.message);
        }
      };
    
    return (
        <div className="my-books-container max-w-screen-lg mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">My Borrowed Books</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myBooks.map((book) => (
                    <div key={book.book_id} className="book-card bg-slate-200 p-4 rounded-md shadow-md">
                        <img
                            src={book.Book.image_path}
                            alt={book.title}
                            className="w-full h-60 object-cover mb-4"
                        />
                        <h2 className="text-lg font-bold text-gray-800">{book.Book.title}</h2>
                        <p className="text-sm text-gray-600">{book.Book.author}</p>
                        <p className="text-sm text-gray-600">Borrowed - {new Date(book.borrowed_at).toLocaleDateString('en-GB')}</p>
                        <p className="text-sm text-gray-600">Due - {new Date(book.due_at).toLocaleDateString('en-GB')}</p>
                        <div className="flex gap-x-2">
                            <button className="gap-x-2 mt-4 px-2 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-800"
                                onClick={() => navigateTo(`/myBooks/viewBook?id=${book.book_id}`)}
                                >
                                Read Book
                            </button>
                            <button className="mt-4 px-2 py-1 bg-red-400 text-white rounded-md hover:bg-red-500"
                                onClick={() => handleReturn(book.book_id)}
                                >
                                Return Book
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyBooks;
