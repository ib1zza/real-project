import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router";
import { HomePage } from './pages/HomePage';
import { DefaultLayout } from './components/layout/DefaultLayout';


function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<DefaultLayout />}>
            <Route index element={<HomePage />} />
            {/* <Route path="catalog" element={<CatalogPage />} /> */}
          </Route>
        </Routes>
      </Router>
    </div>
  )
}

export default App
