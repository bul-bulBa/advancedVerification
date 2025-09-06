import api from '../api/index'
import {AuthResponse} from '../models/response/AuthResponse'
import axios from 'axios'
import {API_URL} from '../api/index'

export const AuthService = {
    login(email: string, password: string) {
    return api.post<AuthResponse>('/login', {email, password})
        .then(res => res.data)
    },
    registration(email: string, password: string) {
    return api.post<AuthResponse>('/registration', {email, password})
        .then(res => res.data)
    },
    logout(): Promise<void> {
    return api.post('/logout')
    },
    checkAuth() {
        return axios.get<AuthResponse>(`${API_URL}/refresh`, {withCredentials: true})
            .then(res => res.data)
    }   
}