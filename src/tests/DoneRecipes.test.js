import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react-dom/test-utils';
import renderWithRouterAndRedux from './helpers/renderWithRouterAndContext';
import App from '../App';

const doneRecipesUrl = '/done-recipes';

const doneRecipesList = [
  {
    id: '52771',
    type: 'meal',
    nationality: 'Italian',
    category: 'Vegetarian',
    alcoholicOrNot: '',
    name: 'Spicy Arrabiata Penne',
    image: 'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg',
    doneDate: '23/06/2020',
    tags: ['Pasta', 'Curry', 'Salt'],
  },
  {
    id: '52772',
    type: 'meal',
    nationality: 'Japanese',
    category: 'Chicken',
    alcoholicOrNot: '',
    name: 'Teriyaki Chicken Casserole',
    image: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
    doneDate: '20/06/2020',
    tags: ['Casserole'],
  },
  {
    id: '178319',
    type: 'drink',
    nationality: '',
    category: 'Cocktail',
    alcoholicOrNot: 'Alcoholic',
    name: 'Aquamarine',
    image: 'https://www.thecocktaildb.com/images/media/drink/zvsre31572902738.jpg',
    doneDate: '23/06/2020',
    tags: [''],
  },
];

describe('Testando a tela de Done Recipes', () => {
  it('se os botões de filtro renderizam na tela', () => {
    renderWithRouterAndRedux(<App />, doneRecipesUrl);
    const allFilterBtn = screen.getByRole('button', { name: /all/i });
    const drinksFilterBtn = screen.getByRole('button', { name: /drinks/i });
    const mealsFilterBtn = screen.getByRole('button', { name: /meals/i });

    expect(allFilterBtn).toBeInTheDocument();
    expect(drinksFilterBtn).toBeInTheDocument();
    expect(mealsFilterBtn).toBeInTheDocument();
  });

  it('se a mensagem "Nenhuma receita pronta" aparece caso não houver receitas feitas', () => {
    // localStorage.clear();
    renderWithRouterAndRedux(<App />, doneRecipesUrl);
    const noDoneRecipesText = screen.getByText('Nenhuma receita pronta');
    expect(noDoneRecipesText).toBeInTheDocument();
  });
  it('se renderiza a lista de receitas prontas do localStorage', () => {
    localStorage.setItem('doneRecipes', JSON.stringify(doneRecipesList));

    renderWithRouterAndRedux(<App />, doneRecipesUrl);

    // waitFor(() => {
    //   expect(screen.getByText('Nenhuma receita pronta')).not.toBeInTheDocument();
    // });

    expect(screen.queryByText(/spicy arrabiata penne/i)).toBeInTheDocument();

    localStorage.clear();
  });

  it('se os botões de filtro funcionam', () => {
    localStorage.setItem('doneRecipes', JSON.stringify(doneRecipesList));

    renderWithRouterAndRedux(<App />, doneRecipesUrl);
    expect(screen.queryByText(/spicy arrabiata penne/i)).toBeInTheDocument();
    expect(screen.queryByText(/aquamarine/i)).toBeInTheDocument();

    const allFilter = screen.queryByTestId('filter-by-all-btn');
    const drinkFilter = screen.queryByTestId('filter-by-drink-btn');
    const mealsFilter = screen.queryByTestId('filter-by-meal-btn');

    act(() => {
      userEvent.click(drinkFilter);
    });

    waitFor(() => {
      expect(screen.queryByText(/spicy arrabiata penne/i)).not.toBeInTheDocument();
    });

    act(() => {
      userEvent.click(mealsFilter);
    });

    waitFor(() => {
      expect(screen.queryByText(/aquamarine/i)).not.toBeInTheDocument();
    });

    act(() => {
      userEvent.click(allFilter);
    });

    waitFor(() => {
      expect(screen.queryByText(/aquamarine/i)).toBeInTheDocument();
      expect(screen.queryByText(/spicy arrabiata penne/i)).toBeInTheDocument();
    });
    localStorage.clear();
  });
  it('se o botão de compartilhar funciona', async () => {
    localStorage.setItem('doneRecipes', JSON.stringify(doneRecipesList));
    Object.assign(navigator, {
      ...navigator,
      clipboard: {
        ...navigator.clipboard,
        writeText: () => {},
      },
    });

    jest.spyOn(navigator.clipboard, 'writeText');

    renderWithRouterAndRedux(<App />, doneRecipesUrl);

    const shareBtn2 = screen.queryByTestId('2-horizontal-share-btn');
    const shareBtn0 = screen.queryByTestId('0-horizontal-share-btn');
    expect(shareBtn2).toBeInTheDocument();
    act(() => {
      userEvent.click(shareBtn2);
    });

    expect(navigator.clipboard.writeText)
      .toHaveBeenCalledWith(`${window.location.origin}/drinks/178319`);

    await waitFor(() => {
      expect(screen.queryByText('Link copied!')).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(screen.queryByText('Link copied!')).not.toBeInTheDocument();
    }, { timeout: 3000 });

    act(() => {
      userEvent.click(shareBtn0);
    });

    expect(navigator.clipboard.writeText)
      .toHaveBeenCalledWith(`${window.location.origin}/meals/52771`);

    // waitForElementToBeRemoved(screen.queryByText('Link copied!'));

    screen.debug();

    localStorage.clear();
  });

  it('se renderiza os spans', () => {
    localStorage.setItem('doneRecipes', JSON.stringify(doneRecipesList));

    renderWithRouterAndRedux(<App />, doneRecipesUrl);
    const tagPasta = screen.queryByTestId('0-Pasta-horizontal-tag');
    const tagCurry = screen.queryByTestId('0-Curry-horizontal-tag');
    const tagCasserole = screen.queryByTestId('1-Casserole-horizontal-tag');

    expect(tagPasta).toBeInTheDocument();
    expect(tagCurry).toBeInTheDocument();
    expect(tagCasserole).toBeInTheDocument();

    localStorage.clear();
  });
});
