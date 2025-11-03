import { useEffect, useState } from "react";
import { getAllQuoteImages } from "../services/quoteService";

export default function QuoteGenerator() {

    const [imageQuotes, setimageQuotes] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [currentQuote, setCurrentQuote] = useState(null);

    //load all quotes on mount
    useEffect(() => {
        const loadImages = async () => {
            try {
                const imageData = await getAllQuoteImages('images');
                setimageQuotes(imageData);

                //auto-generate first quote
                if (imageData.length > 0) {
                    const randomIndex = Math.floor(Math.random() * imageData.length);
                    setCurrentQuote(imageData[randomIndex]);
                }
            } catch (error) {
                console.error('Error fetching image:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadImages();
    }, []);

    const generateRandomQuote = () => {
        if (imageQuotes.length > 0) {
            const randomIndex = Math.floor(Math.random() * imageQuotes.length);
            setCurrentQuote(imageQuotes[randomIndex]);
        }
    };

    if (isLoading) return <div>Loading images...</div>;

    if (imageQuotes.length === 0) return <div>No images found</div>;

    return (
        <>
            <h2 className="text-3xl font-bold underline">Quote Generator</h2>

            {/* {imageQuotes.map((image, index) => (
             <div key={index}>
                <img 
                  key={index}
                  src={image.url}
                  alt={image.name}
                  style={{ width: '100%', margin: '10px'}}
                />
             </div>

            ))} */}

            <button
                onClick={generateRandomQuote}
                className="mt-3 font-passion"
                style={{
                    padding: '10px 20px',
                    backgroundColor: 'orange',
                    cursor: 'pointer',
                    color: 'white'
                }}
            >
                Generate Quote
            </button>

            {currentQuote && (
                <div>
                    <img
                        src={currentQuote.url}
                        alt={currentQuote.name}
                        style={{ width: '100%', margin: '10px' }}
                    />
                </div>
            )}

            {/* {!currentQuote && (
                <p>
                    Click button to generate random quote
                </p>
            )} */}

        </>
    );
}