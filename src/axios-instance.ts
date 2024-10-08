import axios from 'axios';

const apiClient = axios.create({
    baseURL: "192.168.1.7:8100/", 
    headers: {
        'Content-Type': 'application/json',
    },
}); 

export default apiClient; 
