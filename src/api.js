import axios from 'axios';

const searchImages = async (term) => {
    const response = await axios.get('https://api.unsplash.com/search/photos', {
        headers:{
            'Accept-Version': 'v1',
            // this is to remove the api key but still not the most secure.
            Authorization: import.meta.env.VITE_API_URL,
        },
        params: {
            query: term,
        }
    });
    return response.data.results;
};

export default searchImages;