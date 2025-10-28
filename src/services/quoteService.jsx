import { ref, getDownloadURL, listAll } from 'firebase/storage';
import { storage } from '../firebase';

export const getAllQuoteImages = async () => {
    const quoteRef = ref(storage, 'quotes');
    const result = await listAll(quotesRef);

    const urls = await Promise.all(
        result.items.map(async (itemRef) => {
            const url = await getDownloadURL(itemRef);
            return {
                id: itemRef.name,
                url: url,
                name: itemRef.name
            };
        })
    );

    return urls;
}

export const getRandomQuoteImage = async () => {
    const quotes = await getAllQuoteImages();
    return quotes[Math.floor(Math.random() * quotes.length)];
}

export const getQuoteImage = async (imageName) => {
    const imageRef = ref(storage, `quotes/${imageName}`);
    return await getDownloadURL(imageRef);
}