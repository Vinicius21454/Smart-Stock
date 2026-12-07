
import { useEffect, useState } from 'react';
import api from '../services/api';
import './Products.css';

function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('all');
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        quantity: '',
        category: ''
    });

    useEffect(() => {
        loadProducts();
        loadCategories();
    }, []);

    function loadProducts() {
        api.get('products/')
            .then(response => setProducts(response.data))
            .catch(error => console.error('Erro ao buscar produtos:', error));
    }

    function loadCategories() {
        api.get('categories/')
            .then(response => setCategories(response.data))
            .catch(error => console.error('Erro ao buscar categorias:', error));
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    function handleEdit(product) {
        setEditingId(product.id);

        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            quantity: product.quantity,
            category: product.category
        });

        setShowForm(true);
    }

    function handleCancel() {
        setShowForm(false);
        setEditingId(null);

        setFormData({
            name: '',
            description: '',
            price: '',
            quantity: '',
            category: ''
        });
    }

    function handleDelete(product) {
        const confirmDelete = window.confirm(
            `Tem certeza que deseja excluir o produto "${product.name}"?`
        );

        if (!confirmDelete) return;

        api.delete(`products/${product.id}/`)
            .then(() => {
                loadProducts();
                alert('Produto excluído com sucesso!');
            })
            .catch(error => {
                console.error('Erro ao excluir produto:', error);
                alert('Erro ao excluir produto!');
            });
    }

    function handleSubmit(event) {
        event.preventDefault();

        const data = {
            ...formData,
            quantity: Number(formData.quantity),
            category: Number(formData.category)
        };

        const wasEditing = editingId !== null;

        const request = wasEditing
            ? api.put(`products/${editingId}/`, data)
            : api.post('products/', data);

        request
            .then(() => {
                handleCancel();
                loadProducts();

                alert(
                    wasEditing
                        ? 'Produto atualizado com sucesso!'
                        : 'Produto cadastrado com sucesso!'
                );
            })
            .catch(error => {
                console.error('Erro ao salvar produto:', error);
                alert('Erro ao salvar produto!');
            });
    }

    function getStockStatus(quantity) {
        if (quantity === 0) {
            return {
                label: 'Sem estoque',
                className: 'stock-empty'
            };
        }

        if (quantity <= 5) {
            return {
                label: 'Estoque baixo',
                className: 'stock-low'
            };
        }

        return {
            label: 'Em estoque',
            className: 'stock-available'
        };
    }

    const filteredProducts = products.filter(product => {
        const matchesName = product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === '' ||
            String(product.category) === selectedCategory;

        const quantity = Number(product.quantity);

        const matchesStatus =
            selectedStatus === 'all' ||
            (selectedStatus === 'available' && quantity > 5) ||
            (selectedStatus === 'low' && quantity > 0 && quantity <= 5) ||
            (selectedStatus === 'empty' && quantity === 0);

        return matchesName && matchesCategory && matchesStatus;
    });

    function clearFilters() {
        setSearchTerm('');
        setSelectedCategory('');
        setSelectedStatus('all');
    }

    return (
        <div className="products">

            <div className="products-header">
                <div>
                    <h1>Produtos</h1>
                    <p>Gerencie os produtos do seu estoque.</p>
                </div>

                <button
                    className="btn-new-product"
                    onClick={() => {
                        handleCancel();
                        setShowForm(true);
                    }}
                >
                    + Novo Produto
                </button>
            </div>

            {showForm && (
                <form className="product-form" onSubmit={handleSubmit}>
                    <h2>{editingId ? 'Editar Produto' : 'Novo Produto'}</h2>

                    <input
                        type="text"
                        name="name"
                        placeholder="Nome do produto"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Descrição"
                        value={formData.description}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Preço"
                        min="0"
                        step="0.01"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantidade"
                        min="0"
                        value={formData.quantity}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Selecione uma categoria</option>

                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>

                    <div className="product-form-actions">
                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={handleCancel}
                        >
                            Cancelar
                        </button>

                        <button type="submit" className="btn-save">
                            {editingId ? 'Salvar Alterações' : 'Salvar Produto'}
                        </button>
                    </div>
                </form>
            )}

            {/* Filtros */}

            <div className="products-filters">

                <div className="filter-search">
                    <label>Pesquisar produto</label>

                    <input
                        type="text"
                        placeholder="Digite o nome do produto..."
                        value={searchTerm}
                        onChange={event => setSearchTerm(event.target.value)}
                    />
                </div>

                <div className="filter-category">
                    <label>Categoria</label>

                    <select
                        value={selectedCategory}
                        onChange={event => setSelectedCategory(event.target.value)}
                    >
                        <option value="">Todas as categorias</option>

                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="filter-status">
                    <label>Status do estoque</label>

                    <select
                        value={selectedStatus}
                        onChange={event => setSelectedStatus(event.target.value)}
                    >
                        <option value="all">Todos os status</option>
                        <option value="available">Em estoque</option>
                        <option value="low">Estoque baixo</option>
                        <option value="empty">Sem estoque</option>
                    </select>
                </div>

                <button
                    className="btn-clear-filters"
                    onClick={clearFilters}
                    type="button"
                >
                    Limpar filtros
                </button>

            </div>

            {/* Resultado dos filtros */}

            <div className="products-results">
                <span>
                    {filteredProducts.length} produto(s) encontrado(s)
                </span>
            </div>

            {/* Tabela */}

            <div className="products-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>Categoria</th>
                            <th>Preço</th>
                            <th>Quantidade</th>
                            <th>Status</th>
                            <th>Ações</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredProducts.map(product => {
                            const stockStatus = getStockStatus(
                                Number(product.quantity)
                            );

                            return (
                                <tr key={product.id}>
                                    <td>{product.name}</td>
                                    <td>{product.category_name}</td>

                                    <td>
                                        {Number(product.price).toLocaleString(
                                            'pt-BR',
                                            {
                                                style: 'currency',
                                                currency: 'BRL'
                                            }
                                        )}
                                    </td>

                                    <td>{product.quantity}</td>

                                    <td>
                                        <span className={`stock-status ${stockStatus.className}`}>
                                            {stockStatus.label}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="product-actions">
                                            <button
                                                className="btn-edit"
                                                onClick={() => handleEdit(product)}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="btn-delete"
                                                onClick={() => handleDelete(product)}
                                            >
                                                Excluir
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}

                        {filteredProducts.length === 0 && (
                            <tr>
                                <td colSpan="6">
                                    Nenhum produto encontrado.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default Products;
