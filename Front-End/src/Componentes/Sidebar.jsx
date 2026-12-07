
import { Link } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
    return (
        <aside className="sidebar">
            <h2>SmartStock</h2>

            <nav>
                <Link to="/">Dashboard</Link>
                <Link to="/products">Produtos</Link>
                <Link to="/categories">Categorias</Link>
            </nav>
        </aside>
    );
}

export default Sidebar;
