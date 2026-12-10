import { useState } from 'react'
import './App.css'
import Body from './componets/Body'
import {Provider} from 'react-redux'
import appStore from './redux/AppStore'

function App() {
  return (
    <>
    <Provider store={appStore}>
         <Body />
    </Provider>
    
    </>
  )
}

export default App
