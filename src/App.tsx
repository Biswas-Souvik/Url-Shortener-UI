import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CreateShortUrl from './pages/CreateShortUrl.tsx';
import RedirectPage from './pages/RedirectPage.tsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<CreateShortUrl />} />
        <Route path='/short/:shortId' element={<RedirectPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
