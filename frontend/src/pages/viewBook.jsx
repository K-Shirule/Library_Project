import axios from 'axios';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ViewBook = () => {
    const [pdfUrl, setPdfUrl] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
    const bookid = new URLSearchParams(location.search).get('id');

    useEffect(() => {
        const fetchBook = async () => {
            try {
                if (!bookid) {
                    return navigate('/myBooks'); //redirect
                }

                //get the pdf
                const response = await axios.post('http://localhost:5000/books/viewBook',{bookid}, {
                    withCredentials: true,
                    responseType: 'blob',
                });

                // get file from the binary data
                const pdfBlobUrl = URL.createObjectURL(response.data);

                setPdfUrl(pdfBlobUrl);
            } catch (err) {
                alert(err.response?.data?.message || 'Error fetching book');
            }
        };

        fetchBook();
    }, [bookid, navigate]);

    return (
        <div className="book-reader-container max-w-screen-lg mx-auto py-8 px-4">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">{}</h1>
            <div className="pdf-viewer">
                {pdfUrl && (
                    <iframe
                        src={pdfUrl+"#toolbar=0"}
                        width="100%"
                        height="600px"
                        frameBorder="0"
                    ></iframe>
                )}
            </div>
        </div>
    );
};

export default ViewBook;
