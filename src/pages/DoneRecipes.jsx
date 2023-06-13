import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom/cjs/react-router-dom.min';
import copy from 'clipboard-copy';
import shareIcon from '../images/shareIcon.svg';
import drinkIcon from '../images/drinkIcon.svg';
import mealIcon from '../images/mealIcon.svg';
import searchIcon from '../images/searchIcon.svg';

// const copy = require('clipboard-copy');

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

  const handleCopy = (url) => {
    const setSeconds = 3000;
    copy(url);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, setSeconds);
  };

  return (
    <div>
      <section>
        <button
          onClick={ () => setFilteredList(listRecipes) }
          data-testid="filter-by-all-btn"
        >
          <img src={ searchIcon } alt="" />
          All
        </button>
        <button
          onClick={ () => handleFilters('drink') }
          data-testid="filter-by-drink-btn"
        >
          <img src={ drinkIcon } alt="" />
          Drinks
        </button>
        <button
          onClick={ () => handleFilters('meal') }
          data-testid="filter-by-meal-btn"
        >
          <img src={ mealIcon } alt="" />
          Meals
        </button>
      </section>
      <main>
        {
          filteredList.length > 0 ? filteredList.map((recipe, i) => {
            if (recipe.type === 'meal') {
              return (
                <div key={ recipe.id }>
                  <Link to={ `/meals/${recipe.id}` }>
                    <img
                      width="50"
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
                  <button onClick={ () => handleCopy(`http://localhost:3000/meals/${recipe.id}`) }>
                    <img
                      data-testid={ `${i}-horizontal-share-btn` }
                      src={ shareIcon }
                      alt=""
                    />
                  </button>
                  {/* {!isCopied && <span>Link copied!</span>} */}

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
              <div key={ recipe.id }>
                <Link to={ `/drinks/${recipe.id}` }>
                  <img
                    width="50px"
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
                <button onClick={ () => handleCopy(`http://localhost:3000/drinks/${recipe.id}`) }>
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
      {isCopied && <span>Link copied!</span>}
    </div>
  );
}

export default DoneRecipes;
