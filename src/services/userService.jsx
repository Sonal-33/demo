import axios from 'axios';

export const getAllUsers= async()=>{
    return axios.get('https://jsonplaceholder.typicode.com/users');
}