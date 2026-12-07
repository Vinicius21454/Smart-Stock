
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from '../src/Componentes/Sidebar';
import Dashboard from '../src/Componentes/Dashboard';
import Products from '../src/Componentes/Products';
import Categories from '../src/Componentes/Categories';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <Sidebar />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/categories" element={<Categories />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
