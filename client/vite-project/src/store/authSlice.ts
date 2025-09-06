import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {AuthService} from '../services/AuthService'
import {AuthResponse} from '../models/response/AuthResponse'
import {IUser} from '../models/IUser'
import {stateType} from './StoreConfig'

type authThunkType = {
    email: string,
    password: string
}

export const loginThunk = createAsyncThunk(
    'auth/loginThunk',
    async ({email, password}: authThunkType): Promise<AuthResponse> => {
        return await AuthService.login(email, password)
    }
)

export const registrThunk = createAsyncThunk(
    'auth/registrThunk',
    async ({email, password}: authThunkType): Promise<AuthResponse> => {
        return await AuthService.registration(email, password)
    }
)

export const logoutThunk = createAsyncThunk(
    'auth/logoutThunk',
    async () => {
        return await AuthService.logout()
    }
)

export const checkAuthThunk = createAsyncThunk(
    'auth/checkAuthThunk',
    async (): Promise<AuthResponse> => {
        return await AuthService.checkAuth()
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null as IUser | null,
        isAuth: false,
        error: null as string | null,
        isLoading: false,
    },
    reducers: {},
    extraReducers: (buider) => {
        buider
        .addCase(loginThunk.fulfilled, (state, action) => {
            localStorage.setItem('token', action.payload.accessToken)
            console.log(action.payload)
            state.isAuth = true
            state.user = action.payload.user
        })
        .addCase(loginThunk.rejected, (state, action) => {
            if(action.error.message) {
                state.error = action.error.message
            }
        })

        .addCase(registrThunk.fulfilled, (state, action) => {
            localStorage.setItem('token', action.payload.accessToken)
            console.log(action.payload)
            state.isAuth = true
            state.user = action.payload.user
        })
        .addCase(registrThunk.rejected, (state, action) => {
            if(action.error.message) {
                state.error = action.error.message
            }
        })

        .addCase(logoutThunk.fulfilled, (state, action) => {
            localStorage.removeItem('token')
            console.log(action.payload)
            state.isAuth = false
            state.user = null
        } )

        .addCase(checkAuthThunk.pending, (state, action) => {
            state.isLoading = true
        })
        .addCase(checkAuthThunk.fulfilled, (state, action) => {
            localStorage.setItem('token', action.payload.accessToken)
            console.log(action.payload)
            state.isAuth = true
            state.user = action.payload.user
            state.isLoading = false
        })
        .addCase(checkAuthThunk.rejected, (state, action) => {
            console.log("error: " +  action)
            state.isLoading = false
        })
    }
})

export const isAuthSelector = (state: stateType): boolean => state.auth.isAuth
export const emailSelector = (state: stateType): string | undefined => state.auth.user?.email
export const loadingSelector = (state: stateType): boolean => state.auth.isLoading
export const isActivatedselector = (state: stateType): boolean => {
    if(state.auth.user === null) {return false}
    return state.auth.user.isActivated
}

export default authSlice.reducer