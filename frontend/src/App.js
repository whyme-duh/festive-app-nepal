import './App.css';
import Home from './pages/Home';
import About from './pages/About';
import Festivals from './pages/Festivals';
import Navbar from './components/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {
  Card,
  Container,
  Grid,
  CardContent,
  Typography,
  Button,
  TextField,
  Box,
} from '@mui/material';
import FestivalDetailPage from './pages/FestivalDetailPage';
import DayDetailPage from './pages/DayDetailPage';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/festivals' element={<Festivals/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/festivals/:id' element={<FestivalDetailPage/>}/>
          <Route path='/festivals/:id/days/:dayId' element={<DayDetailPage/>}/>
        </Routes>
      </div>
      
    </BrowserRouter>
      
  );
}

export default App;
