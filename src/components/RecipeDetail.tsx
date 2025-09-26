
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import './RecipeDetail.css';

interface Recipe {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  caloriesPerServing: number;
  rating: number;
  difficulty: string;
  ingredients: string[];
  instructions: string[];
}

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipeDetail = async () => {
      try {
        const response = await axios.get(`https://dummyjson.com/recipes/${id}`);
        setRecipe(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching recipe details', error);
        setLoading(false);
      }
    };
    fetchRecipeDetail();
  }, [id]);

  if (loading) return <p>Carregando detalhes...</p>;

  if (!recipe) return <p>Receita não encontrada.</p>;

  return (
    <div className="recipe-detail-row">
      <div className="recipe-detail-card">
        <h2>{recipe.name}</h2>
        <img src={recipe.image} alt={recipe.name} />
        <p><strong>Tipo:</strong> {recipe.cuisine}</p>
        <p><strong>Tempo de Preparo:</strong> {recipe.prepTimeMinutes} min</p>
        <p><strong>Tempo de Cozimento:</strong> {recipe.cookTimeMinutes} min</p>
        <p><strong>Porções:</strong> {recipe.servings}</p>
        <p><strong>Calorias:</strong> {recipe.caloriesPerServing} kcal</p>
        <p><strong>Nota:</strong> {recipe.rating}</p>
        <p><strong>Dificuldade:</strong> {recipe.difficulty}</p>
      </div>
      <div className="recipe-detail-card">
        <h3>Ingredientes:</h3>
        <ul>
          {Array.isArray(recipe.ingredients) && recipe.ingredients.map((ingredient: string, index: number) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
        <h3>Instruções de Preparo:</h3>
        <ol>
          {Array.isArray(recipe.instructions) && recipe.instructions.map((step: string, idx: number) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default RecipeDetail;
