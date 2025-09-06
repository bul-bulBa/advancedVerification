import api from '../api/index'
import { AxiosResponse } from "axios"
import {AuthResponse} from '../models/response/AuthResponse'
import {IUser} from '../models/IUser'
import {Users} from '../models/IUser'

export const UserService = {
    fetchUsers(): Promise<Users[]> {
    return api.get<Users[]>('/users')
        .then(res => res.data)
    },
}