import { useState, useEffect } from "react";
import axios from "axios";

const LibrarianPanel = () => {
    const [books, setBooks] = useState([]);
    const [form, setForm] = useState({
        title: "",
        author: "",
        isbn: "",
        image: null,
        pdf: null,
        genre: "",
        description: "",
    });
    

    //get all the books
    useEffect(() => {
        

        const fetchBooks = async () => {
        try {
            const response = await axios.get("http://localhost:5000/books", {
            withCredentials: true,
            });
            setBooks(response.data);
        } catch (err) {
            console.log(err);
        }
        };
        fetchBooks();
    }, []);

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        setForm((prev) => ({
        ...prev,
        [name]: files ? files[0] : value,
        }));
    };

    //clear form
    const handleClear = () =>{
        setForm({
        title: "",
        author: "",
        isbn: "",
        image: null,
        pdf: null,
        genre: "",
        description: "",
        });
    }

    //submit form
    const handleSubmit = async (e) => {
        e.preventDefault();
        

        try{
            const formData = new FormData();
            Object.entries(form).forEach(([key, value]) => formData.append(key, value));
            
            // add new book
            console.log("here");
            await axios.post(
                "http://localhost:5000/librarian/addBook",
                formData, 
                { withCredentials: true }
            );
            handleClear();
            window.location.reload();
        } 
        catch (err){
            alert(err.response.data.message);
        }
    };

    //delete a book
    const handleDelete = async (bookId) => {
        try {
        await axios.post(
            'http://localhost:5000/librarian/deleteBook',
            {bookId},
            {withCredentials: true}
        );
        setBooks((prevBooks) => prevBooks.filter((book) => book.id !== bookId));
        } catch (err) {
        console.log(err);
        }
    };

    //UI
    return (
        <div className="max-w-screen-lg mx-auto py-8 px-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Librarian Panel</h1>
        <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800">
            Add New Book
            </h2>
            <form className="space-y-4 mt-4" onSubmit={handleSubmit}>
                <input
                    //required
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={form.title}
                    onChange={handleInputChange}
                    className="block w-full p-2 border border-gray-300 rounded-md"
                />
                <input
                    //required
                    type="text"
                    name="author"
                    placeholder="Author"
                    value={form.author}
                    onChange={handleInputChange}
                    className="block w-full p-2 border border-gray-300 rounded-md"
                />
                <input
                    //required
                    type="text"
                    name="isbn"
                    placeholder="ISBN"
                    value={form.isbn}
                    onChange={handleInputChange}
                    className="block w-full p-2 border border-gray-300 rounded-md"
                />
                <input
                    type="text"
                    name="genre"
                    placeholder="Genre"
                    value={form.genre}
                    onChange={handleInputChange}
                    className="block w-full p-2 border border-gray-300 rounded-md"
                />
                <textarea
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleInputChange}
                    className="block w-full p-2 border border-gray-300 rounded-md"
                ></textarea>
                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleInputChange}
                    className="block w-full p-2 border border-gray-300 rounded-md"
                />
                <input
                    //required
                    type="file"
                    name="pdf"
                    accept="application/pdf"
                    onChange={handleInputChange}
                    className="block w-full p-2 border border-gray-300 rounded-md"
                />
                <div className="flex gap-x-3">
                    <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-800"
                    >
                    Add Book
                    </button>
                    <button onClick={handleClear}
                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-800">
                    Clear
                    </button>
                </div>
            </form>
        </div>
        <div>
            <h2 className="text-xl font-semibold text-gray-800">Book List</h2>
            <ul className="mt-4 space-y-4">
            {books.map((book) => (
                <li
                key={book.id}
                className="p-4 border border-gray-300 rounded-md bg-blue-200 flex justify-between items-center"
                >
                <div>
                    <h3 className="text-lg font-bold">{book.title}</h3>
                    <p>Author: {book.author}</p>
                    <p>ISBN: {book.ISBN}</p>
                    <p>Genre: {book.genre}</p>
                    <p>Description: {book.description}</p>
                </div>
                <div>
                    
                    <button
                    className="px-3 py-1 bg-red-600 text-white rounded-md"
                    onClick={() => handleDelete(book.id)}
                    >
                    Delete
                    </button>
                </div>
                </li>
            ))}
            </ul>
        </div>
        </div>
    );
    };

export default LibrarianPanel;
