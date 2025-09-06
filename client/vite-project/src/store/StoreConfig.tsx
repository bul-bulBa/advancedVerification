import {configureStore, combineReducers} from '@reduxjs/toolkit'
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux'
import authReducer from './authSlice'
import usersReducer from './usersSlice'

const rootReducer = combineReducers({
    auth: authReducer,
    user: usersReducer
})

export type stateType = ReturnType<typeof rootReducer>
export const useAppState: TypedUseSelectorHook<stateType> = useSelector

const store = configureStore({ reducer:rootReducer })
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>()

export default store
// import {useAppState, useAppDispatch} from '../store/StoreConfig' 