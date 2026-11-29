import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { mystore } from './redux/stor'
import { Menu } from './components/menue'
import { Routing } from './components/routing'
import './App.css'

function App() {
  return (
    <Provider store={mystore}>
      <BrowserRouter>
        <Menu />
        <Routing />
      </BrowserRouter>
    </Provider>
  )
}

export default App