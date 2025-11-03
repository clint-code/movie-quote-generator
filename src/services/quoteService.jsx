import { ref, getDownloadURL, listAll } from 'firebase/storage';
import { storage } from '../firebase';

export const getAllQuoteImages = async (folderPath = 'images') => {
    
    try {

        //Create a reference to the folder containing images
        const quoteRef = ref(storage, folderPath);

        //List all items in the folder
        const result = await listAll(quoteRef);

        //Get download URLSs from all items
        const urlPromises = result.items.map(itemRef => getDownloadURL(itemRef));
        const urls = await Promise.all(urlPromises);

        //Return array of objects with URL and metadata
        return result.items.map((itemRef, index) => ({
            name: itemRef.name,
            fullPath: itemRef.fullPath,
            url: urls[index]
        }));
    } catch (error){
        console.error('Error fetching images:', error);
        throw error;
    }

};