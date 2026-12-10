import {configureStore} from '@reduxjs/toolkit'
import userReducer from './UserSlice'
import netflixSlice from './NetflixSlice'

const appStore = configureStore({
    reducer :{
        user: userReducer,
        netflix : netflixSlice,
    },
})

export default appStore;