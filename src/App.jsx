import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cardapio from './Cardapio/Cardapio';

function App() {
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path="/Cardapio" element={<Cardapio />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;