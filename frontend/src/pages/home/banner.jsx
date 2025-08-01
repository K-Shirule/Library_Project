import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Banner = () => {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await axios.get('http://localhost:5000/books/newestBooks');
                setBooks(response.data); 
            } catch (error) {
                console.error('Error fetching the latest books:', error.response?.data?.message);
            }
        };

        fetchBooks();
    }, []);

    return (
        <div className="flex flex-col py-16 items-center" >
            <div className="mb-10">
                <h1 className="md:text-5xl text-2xl font-medium font-exo">
                    Newest Additions to The Library!
                </h1>
            </div>
            <div className='bg-gradient-to-b from-myBlue via-white to-blue-100 py-7 px-7'>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 items-center md:ml-60">
                {books.length > 0 ? (
                    books.map((book) => (
                        <Link to={`/books/book?id=${book.id}`} key={book.id}>
                            <div className="flex flex-col items-center space-y-2">
                                <img
                                    src={book.image_path}
                                    alt={book.title}
                                    className="w-40 h-60 object-cover rounded shadow group-hover:scale-105 transition-transform duration-300"
                                />
                                <h2 className="text-lg font-semibold text-center">{book.title}</h2>
                                <p className="text-sm text-gray-500 text-center">{book.author}</p>
                            </div>
                        </Link>
                    ))
                ) : (
                    <p>No books available</p>
                )}
            </div>
            </div>
        </div>
    );
};

export default Banner;
