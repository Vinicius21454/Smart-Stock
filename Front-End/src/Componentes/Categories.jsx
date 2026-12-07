
import { useEffect, useState } from 'react';
import './Categories.css';
import api from '../services/api';

function Categories() {
    const [categories, setCategories] = useState([]);
    const [categoryName, setCategoryName] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadCategories();
    }, []);

    function loadCategories() {
        api.get('categories/')
            .then(response => setCategories(response.data))
            .catch(error => console.error('Erro ao buscar categorias:', error));
    }

    function handleEdit(category) {
        setEditingId(category.id);
        setCategoryName(category.name);
    }

    function handleCancel() {
        setEditingId(null);
        setCategoryName('');
    }

    function handleSubmit(event) {
        event.preventDefault();

        const data = {
            name: categoryName
        };

        const wasEditing = editingId !== null;

        const request = wasEditing
            ? api.put(`categories/${editingId}/`, data)
            : api.post('categories/', data);

        request
            .then(() => {
                handleCancel();
                loadCategories();

                alert(
                    wasEditing
                        ? 'Categoria atualizada com sucesso!'
                        : 'Categoria cadastrada com sucesso!'
                );
            })
            .catch(error => {
                console.error('Erro ao salvar categoria:', error);
                alert('Erro ao salvar categoria!');
            });
    }

    function handleDelete(category) {
        const confirmDelete = window.confirm(
            `Tem certeza que deseja excluir a categoria "${category.name}"?`
        );

        if (!confirmDelete) return;

        api.delete(`categories/${category.id}/`)
            .then(() => {
                loadCategories();

                if (editingId === category.id) {
                    handleCancel();
                }

                alert('Categoria excluída com sucesso!');
            })
            .catch(error => {
                console.error('Erro ao excluir categoria:', error);

                alert(
                    'Não foi possível excluir. Verifique se existem produtos vinculados a essa categoria.'
                );
            });
    }

    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="categories">

            <div className="categories-header">
                <div>
                    <h1>Categorias</h1>
                    <p>Gerencie as categorias dos seus produtos.</p>
                </div>
            </div>

            <form className="category-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nome da categoria"
                    value={categoryName}
                    onChange={event => setCategoryName(event.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="btn-save-category"
                >
                    {editingId
                        ? 'Salvar alterações'
                        : 'Cadastrar categoria'}
                </button>

                {editingId && (
                    <button
                        type="button"
                        className="btn-cancel-category"
                        onClick={handleCancel}
                    >
                        Cancelar
                    </button>
                )}
            </form>

            <div className="categories-search">
                <input
                    type="text"
                    placeholder="Pesquisar categoria..."
                    value={searchTerm}
                    onChange={event => setSearchTerm(event.target.value)}
                />
            </div>

            <div className="categories-results">
                {filteredCategories.length} categoria(s) encontrada(s)
            </div>

            <div className="categories-list">
                {filteredCategories.map(category => (
                    <div
                        className="category-card"
                        key={category.id}
                    >
                        <div className="category-info">
                            <span>{category.name}</span>

                            <small>
                                {category.products_count ?? 0} produto(s) vinculado(s)
                            </small>
                        </div>

                        <div className="category-actions">
                            <button
                                type="button"
                                className="btn-edit-category"
                                onClick={() => handleEdit(category)}
                            >
                                Editar
                            </button>

                            <button
                                type="button"
                                className="btn-delete-category"
                                onClick={() => handleDelete(category)}
                            >
                                Excluir
                            </button>
                        </div>
                    </div>
                ))}

                {filteredCategories.length === 0 && (
                    <p className="categories-empty">
                        Nenhuma categoria encontrada.
                    </p>
                )}
            </div>

        </div>
    );
}

export default Categories;
