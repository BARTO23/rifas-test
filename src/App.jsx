import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { RaffleProvider } from './context/RaffleContext'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import RaffleDetail from './pages/RaffleDetail'
import CreateRaffle from './pages/CreateRaffle'
import MyRaffles from './pages/MyRaffles'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

function App() {
  return (
    <RaffleProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/*"
            element={
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/rifa/:id" element={<RaffleDetail />} />
                  <Route path="/crear-rifa" element={<CreateRaffle />} />
                  <Route path="/mis-rifas" element={<MyRaffles />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Layout>
            }
          />
        </Routes>
      </Router>
    </RaffleProvider>
  )
}

export default App

