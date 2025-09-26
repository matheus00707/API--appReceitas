import React from 'react';
import { Link } from 'react-router-dom';
import './Card.css';

const Card = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.name} />
      <h3>{recipe.name}</h3>
      <p>Tempo de Preparo: {recipe.prep_time} min</p>
      <p>Tempo de Cozimento: {recipe.cooking_time} min</p>
      <p>Kcal: {recipe.kcal}</p>
      <p>Nota: {recipe.rating}</p>
      <p>Dificuldade: {recipe.difficulty}</p>
      <Link to={`/recipe/${recipe.id}`} className="view-details">
        Ver Detalhes
      </Link>
    </div>
  );
};

export default Card;
