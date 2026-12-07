
import { useEffect, useState } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';

import api from '../services/api';
import './Dashboard.css';

function Dashboard() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        api.get('products/')
            .then(response => {
                setProducts(response.data);
            });

        api.get('categories/')
            .then(response => {
                setCategories(response.data);
            });
    }, []);

    const productsByCategory = categories.map(category => ({
        name: category.name,
        quantidade: products.filter(
            product => product.category === category.id
        ).length
    }));

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Dashboard</h1>
                <p>Visão geral do seu estoque</p>
            </div>

            <div className="dashboard-cards">
                <div className="dashboard-card">
                    <h3>Total de produtos</h3>
                    <span>{products.length}</span>
                </div>

                <div className="dashboard-card-2">
                    <h3>Total de categorias</h3>
                    <span>{categories.length}</span>
                </div>

                <div className="dashboard-card-3">
                    <h3>Estoque baixo</h3>
                    <span>
                        {products.filter(product => product.quantity <= 5).length}
                    </span>
                </div>

                <div className="dashboard-card-4">
                    <h3>Valor em estoque</h3>
                    <span>
                        {products.reduce(
                            (total, product) =>
                                total + Number(product.price) * product.quantity,
                            0
                        ).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}
                    </span>
                </div>
            </div>

            <div className="dashboard-chart">
                <h2>Produtos por categoria</h2>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart
                        data={productsByCategory}
                        style={{ outline: 'none' }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="name"
                            tickLine={false}
                            axisLine={false}
                        />

                        <YAxis
                            allowDecimals={false}
                            tickLine={false}
                            axisLine={false}
                        />

                        <Tooltip
                            cursor={false}
                        />

                        <Bar
                            dataKey="quantidade"
                            fill="#2563EB"
                            radius={[6, 6, 0, 0]}
                            activeBar={{
                                fill: '#60A5FA',
                                stroke: 'none',
                                strokeWidth: 0
                            }}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default Dashboard;
