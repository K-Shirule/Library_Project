import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation} from 'react-router-dom';  

const Books = () => {
    const [books, setBooks] = useState([]);
    const [isLoading, setIsLoading] = useState(true); // for user happiness
    const [error, setError] = useState(null);

    // get the book id from url
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('search');

    useEffect(() => {
        const fetchBooks = async () => {
            setIsLoading(true);
            setError(null);
            
            try {
                //in case user wants to see all books or goes to /books route in frontend
                const response = (query === '' || query === null) 
                    ? await axios.get('http://localhost:5000/books')  //get all the books
                    : await axios.get(`http://localhost:5000/books/search?query=${query}`); //get specific book
                
                setBooks(response.data); 
            }
            //error handling 
            catch (err) {
                setError(err.response.message);
                setBooks([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchBooks();  
    }, [query]);

    /*checkout(() => {

    })*/

    //display books
    return (
        <div className="max-w-screen-lg mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Books</h1>
            {isLoading ? (
                <p>Loading books...</p>
            ) : error ? (
                <p className="text-red-500">{error}</p> 
            ) : books.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {books.map((book) => (
                        <div key={book.id} className="bg-slate-100 max-w-sm h-auto shadow p-4 rounded hover:cursor-pointer">
                            <Link to={`/books/book?id=${book.id}`}>
                            <img
                                src={book.image_path || '/placeholder.png'}
                                alt={book.title}
                                className="w-full h-40 object-cover mb-4"
                            />
                            <h2 className="text-lg font-semibold">{book.title}</h2>
                            <p className="text-gray-700">{book.author}</p>
                            <p className="text-sm text-gray-500">ISBN: {book.ISBN}</p>
                            <p
                                className={`text-sm font-medium mt-2 ${
                                    book.status === 'available'
                                        ? 'text-green-500'
                                        : book.status === 'checked out'
                                        ? 'text-red-500'
                                        : 'text-yellow-500'
                                }`}
                            >
                                {book.status}
                            </p>                         
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No books found</p>
            )}
        </div>
    );
};

export default Books;
