import { useEffect, useState } from 'react';
import { useLocation} from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '../utils/userContext';
import { useContext } from 'react';

const BookDetail = () => {
    const [book, setBook] = useState(null); //for book details
    const [error, setError] = useState(null); // for errors

    const location = useLocation();
    const bookId = new URLSearchParams(location.search).get('id');
    const {user} = useContext(UserContext);

    const handleBorrow = async () => {
        
        if(!user)
            return alert("Please Login Before Borrowing Books");
        try{
            const response = await axios.post("http://localhost:5000/books/borrowBook", {bookId}, {withCredentials: true});
            console.log(response.data.message);
            window.location.reload();
        }catch(err){
            //console.log(err);
            alert(err.response.data.message);
        }
    }

    useEffect(() => {
        const fetchBookDetails = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/books/book?id=${bookId}`);
                setBook(response.data);
            } catch (err) {
                //console.error('Error fetching book details:', err);
                setError('Failed to load book details. Please try again later.' + err.response.data.message);
            }
        };

        fetchBookDetails();
    }, [bookId]);

    if (error) {
        return <div className="error-message">{error}</div>;
    }

    if (!book) {
        return <div>Loading book details...</div>;
    }

    return (
        <div className="book-detail-container max-w-screen-lg mx-auto py-8 px-4">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* bookcover */}
                <div className="h-96 bg-gray-200 flex-shrink-0 overflow-hidden rounded-md">
                    <img
                        src={book.image_path}
                        alt={book.title}
                        className="w-auto h-full object-cover"
                    />
                </div>

                {/* book info */}
                <div className="flex-grow">
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">{book.title}</h1>
                    <p className="text-gray-600 text-lg mb-4">{book.author}</p>
                    <p className="text-gray-700 text-md mb-6">{book.description}</p>

                    {/* more details*/}
                    <div className="flex flex-col gap-2">
                        <p className="text-sm text-gray-600">
                            <strong>Genre:</strong> {book.genre}
                        </p>
                        <p className="text-sm text-gray-600">
                            <strong>Status:</strong> {book.status}
                        </p>
                        <p className="text-sm text-gray-600">
                            <strong>ISBN:</strong> {book.ISBN}
                        </p>
                    </div>

                    {/* borrow */}
                    {book.status === 'available' ? (
                        <button
                            className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                            onClick={handleBorrow}
                        >
                            Borrow Book
                        </button>
                    ) : (
                        <p className="mt-6 text-red-600">Checked Out</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookDetail;
