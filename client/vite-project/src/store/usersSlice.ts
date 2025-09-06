import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {IUser} from '../models/IUser'
import {stateType} from './StoreConfig'
import { UserService } from "../services/UserService";
import {Users} from '../models/IUser'

export const getUsersThunk = createAsyncThunk(
    'user/getUsersThunk',
    async (): Promise<Users[]> => {
        return await UserService.fetchUsers()
    }
)

const usersSlice = createSlice({
    name: 'user',
    initialState: [] as Users[],
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(getUsersThunk.fulfilled, (state, action) => {
            return action.payload
        })
        .addCase(getUsersThunk.rejected, (state, action) => {
            console.log(action.payload)
        })
    }
})

export const usersSelector = (state: stateType) => state.user

export default usersSlice.reducer