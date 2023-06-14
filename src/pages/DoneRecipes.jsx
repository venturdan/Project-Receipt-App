import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';
import shareIcon from '../images/shareIcon.svg';
import drinkIcon from '../images/drinkIcon.svg';
import mealIcon from '../images/mealIcon.svg';
import searchIcon from '../images/searchIcon.svg';
import './DoneRecipes.css';

function DoneRecipes() {
  const [listRecipes, setListRecipes] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const listDoneRecipes = localStorage.getItem('doneRecipes');

    if (listDoneRecipes !== null) {
      const parseDoneRecipes = JSON.parse(listDoneRecipes);
      setListRecipes(parseDoneRecipes);
      setFilteredList(parseDoneRecipes);
    }
  }, []);

  const handleFilters = (type) => {
    const filteredRecipes = listRecipes.filter((recipe) => recipe.type === type);
    setFilteredList(filteredRecipes);
  };

  const handleCopy = (type, id) => {
    const seconds = 1000;
    navigator.clipboard.writeText(`${window.location.origin}/${type}s/${id}`);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, seconds);
  };

  return (
    <div className="done_recipes">
      <section className="filters_container">
        <button
          className="filters_btn"
          onClick={ () => setFilteredList(listRecipes) }
          data-testid="filter-by-all-btn"
        >
          <img src={ searchIcon } alt="" />
          All
        </button>
        <button
          className="filters_btn"
          onClick={ () => handleFilters('drink') }
          data-testid="filter-by-drink-btn"
        >
          <img src={ drinkIcon } alt="" />
          Drinks
        </button>
        <button
          className="filters_btn"
          onClick={ () => handleFilters('meal') }
          data-testid="filter-by-meal-btn"
        >
          <img src={ mealIcon } alt="" />
          Meals
        </button>
      </section>
      <main className="done_recipes_container">
        {
          filteredList.length > 0 ? filteredList.map((recipe, i) => {
            if (recipe.type === 'meal') {
              return (
                <div className="done_recipes_card" key={ recipe.id }>
                  <Link to={ `/meals/${recipe.id}` }>
                    <img
                      className="done_recipes_card_img"
                      data-testid={ `${i}-horizontal-image` }
                      src={ recipe.image }
                      alt=""
                    />
                  </Link>

                  <span
                    data-testid={ `${i}-horizontal-top-text` }
                  >
                    {`${recipe.nationality} - ${recipe.category}`}

                  </span>
                  <Link to={ `/meals/${recipe.id}` }>
                    <p data-testid={ `${i}-horizontal-name` }>{recipe.name}</p>
                  </Link>
                  <span
                    data-testid={ `${i}-horizontal-done-date` }
                  >
                    {recipe.doneDate}

                  </span>
                  <button
                    onClick={ () => handleCopy(recipe.type, recipe.id) }
                  >
                    <img
                      data-testid={ `${i}-horizontal-share-btn` }
                      src={ shareIcon }
                      alt=""
                    />
                  </button>
                  { recipe.tags.length > 2 ? recipe.tags.slice(0, 2).map((tag, index) => (
                    <span
                      key={ index }
                      data-testid={ `${i}-${tag}-horizontal-tag` }
                    >
                      {`${tag} `}

                    </span>
                  )) : (recipe.tags.map((tag, idx) => (
                    <span
                      key={ idx }
                      data-testid={ `${i}-${tag}-horizontal-tag` }
                    >
                      {`${tag} `}

                    </span>
                  ))
                  )}
                </div>
              );
            }
            return (
              <div className="done_recipes_card" key={ recipe.id }>
                <Link to={ `/drinks/${recipe.id}` }>
                  <img
                    className="done_recipes_card_img"
                    data-testid={ `${i}-horizontal-image` }
                    src={ recipe.image }
                    alt=""
                  />

                </Link>
                <span
                  data-testid={ `${i}-horizontal-top-text` }
                >
                  {`${recipe.alcoholicOrNot}`}

                </span>
                <Link to={ `/drinks/${recipe.id}` }>
                  <p data-testid={ `${i}-horizontal-name` }>{recipe.name}</p>
                </Link>
                <span data-testid={ `${i}-horizontal-done-date` }>{recipe.doneDate}</span>
                <button onClick={ () => handleCopy(recipe.type, recipe.id) }>
                  <img
                    data-testid={ `${i}-horizontal-share-btn` }
                    src={ shareIcon }
                    alt=""
                  />
                </button>
              </div>
            );
          }) : <p>Nenhuma receita pronta</p>
        }
      </main>
      { isCopied && <span>Link copied!</span>}
    </div>
  );
}

export default DoneRecipes;
