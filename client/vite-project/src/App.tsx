import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LoginForm from './components/LoginForm'
import RegistrForm from './components/RegistrForm'
import { useAppDispatch, useAppState } from './store/StoreConfig'
import {checkAuthThunk} from './store/authSlice'
import {isAuthSelector, emailSelector, 
  logoutThunk, loadingSelector, isActivatedselector} from './store/authSlice'
import {usersSelector, getUsersThunk} from './store/usersSlice'

function App() {
  const dispatch = useAppDispatch()
  const isAuth = useAppState(isAuthSelector)
  const email = useAppState(emailSelector)
  const isLoading = useAppState(loadingSelector)
  const users = useAppState(usersSelector)
  const isActivated = useAppState(isActivatedselector)
  const [isLogin, setIsLogin] = useState(false)

  useEffect(() => {
    if(localStorage.getItem('token')) {
      dispatch(checkAuthThunk())
    }
  }, [])

  if(isLoading) {
    return <div>Завантаження...</div>
  }

  if(!isAuth) {
    return (
      <div>
        <button onClick={() => dispatch(getUsersThunk())}>Получити користувачів</button>
          {
            isLogin 
            ? <LoginForm func={setIsLogin}/> 
            : <RegistrForm func={setIsLogin}/>
          }
      </div>
    )
  }

  return (
    <>
      <h1>Користувач авторизований {email} </h1>
      <h1>{isActivated ? 'акаунт активований' : "АКТИВУЙТЕ АКАУНТ!!!"}</h1>
      <button onClick={() => dispatch(getUsersThunk())}>Получити користувачів</button>
      {users.map(user => 
        <div key={user.email}>{user._id}</div>
      )}
      <button onClick={() => dispatch(logoutThunk())}>Вийти</button>
    </>
  )
}

export default App
