
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Card from '../components/Card';
import Pagination from '../components/Pagination';
import '../App.css';

// Feedbacks simulados
const feedbacks = [
  { user: 'Ana', comment: 'Adorei a receita, ficou deliciosa!', recipe: 'Aloo Keema' },
  { user: 'Carlos', comment: 'Muito fácil de fazer, recomendo.', recipe: 'Beef and Broccoli Stir-Fry' },
  { user: 'Maria', comment: 'Minha família amou!', recipe: 'Butter Chicken' },
  { user: 'João', comment: 'Ótima para o almoço de domingo.', recipe: 'Chicken Biryani' },
  { user: 'Paula', comment: 'Simples e saborosa.', recipe: 'Vegetable Curry' },
];

const Home = () => {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const limit = 6;

  useEffect(() => {
    setLoading(true);
    const fetchRecipes = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/recipes', {
          params: {
            q: searchQuery,
            sortBy,
            order,
            limit,
            skip: (page - 1) * limit,
          },
        });
        setRecipes(response.data.recipes);
        setTotalRecipes(response.data.total);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching recipes', error);
        setLoading(false);
      }
    };
    fetchRecipes();
  }, [searchQuery, sortBy, order, page]);


  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setPage(1);
  };

  const handleSortBy = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
    setPage(1);
  };

  const handleOrder = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setOrder(e.target.value as 'asc' | 'desc');
    setPage(1);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 32 }}>
      <div style={{ flex: 1 }}>
        <header className="filters">
          <input
            type="text"
            placeholder="Buscar receita..."
            value={searchQuery}
            onChange={handleSearch}
          />
          <select value={sortBy} onChange={handleSortBy}>
            <option value="name">Nome</option>
            <option value="rating">Nota</option>
            <option value="difficulty">Dificuldade</option>
          </select>
          <select value={order} onChange={handleOrder}>
            <option value="asc">Crescente</option>
            <option value="desc">Decrescente</option>
          </select>
        </header>
        <div className="recipe-list">
          {loading ? (
            <p>Carregando...</p>
          ) : (
            <div className="recipes-grid">
              {recipes.map((recipe) => (
                <Card key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
        <Pagination
          page={page}
          totalRecipes={totalRecipes}
          limit={limit}
          setPage={setPage}
        />
      </div>
      <aside style={{ width: 320, minWidth: 220, background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px rgba(0,0,0,0.08)', padding: 20, marginTop: 8, maxHeight: '80vh', overflowY: 'auto' }}>
        <h3 style={{ color: '#007bff', marginTop: 0 }}>Feedbacks das Receitas</h3>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {feedbacks.map((fb, idx) => (
            <li key={idx} style={{ marginBottom: 18, borderBottom: '1px solid #f0f0f0', paddingBottom: 10 }}>
              <strong>{fb.user}</strong> sobre <em>{fb.recipe}</em>:
              <div style={{ color: '#444', marginTop: 4 }}>{fb.comment}</div>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};

export default Home;
