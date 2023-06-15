import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act } from 'react-dom/test-utils';
import renderWithRouterAndRedux from './helpers/renderWithRouterAndContext';
import App from '../App';

const dataTestidBtnSearch = 'search-top-btn';
const dataTestidSearchInput = 'search-input';
const idexecbtn = 'exec-search-btn';
const idNameRadio = 'name-search-radio';
const idLetter = 'first-letter-search-radio';

beforeEach(() => {
  jest.spyOn(global, 'fetch');
  jest.spyOn(global, 'alert');
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('Testando o componente SearchBar na página Meals', () => {
  it('se barra de pesquisa é renderizada', async () => {
    renderWithRouterAndRedux(<App />, '/meals');

    expect(global.fetch).toHaveBeenCalled();

    await waitFor(() => {
      expect(screen.queryByText(/carregando.../i)).not.toBeInTheDocument();
    });

    expect(screen.queryByText(/timbits/i)).toBeInTheDocument();

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });

    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const ingredientRadio = screen.queryByTestId('ingredient-search-radio');
    const searchBtn = screen.queryByTestId(idexecbtn);

    expect(searchInput).toBeInTheDocument();
    expect(ingredientRadio).toBeInTheDocument();

    act(() => {
      userEvent.type(searchInput, 'chicken');
      userEvent.click(ingredientRadio);
    });

    expect(searchInput.value).toBe('chicken');
    expect(ingredientRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    expect(global.fetch).toHaveBeenCalledWith(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchInput.value}`);

    await waitFor(() => {
      expect(screen.queryByText(/timbits/i)).not.toBeInTheDocument();
    });

    // screen.debug();
  });

  it('se ao selecionar o filtro name na barra de pesquisa a lista de receitas é atualizada', async () => {
    const { history } = renderWithRouterAndRedux(<App />, '/meals');

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });
    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const nameRadio = screen.queryByTestId(idNameRadio);
    const searchBtn = screen.queryByTestId(idexecbtn);

    act(() => {
      userEvent.type(searchInput, 'pizza');
      userEvent.click(nameRadio);
    });

    expect(searchInput.value).toBe('pizza');
    expect(nameRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    expect(global.fetch).toHaveBeenCalled();
    expect(global.fetch).toHaveBeenCalledWith(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchInput.value}`);

    await waitFor(() => {
      const { pathname } = history.location;
      expect(pathname).toBe('/meals/53014');
    });
    // screen.debug();
  });

  it('se escolhendo o filtro letter ao digitar mais de 1 letra, aparece um alert', async () => {
    renderWithRouterAndRedux(<App />, '/meals');

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });
    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const letterRadio = screen.queryByTestId(idLetter);
    const searchBtn = screen.queryByTestId(idexecbtn);

    act(() => {
      userEvent.type(searchInput, 'aaa');
      userEvent.click(letterRadio);
    });

    expect(searchInput.value).toBe('aaa');
    expect(letterRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    await waitFor(() => {
      expect(global.alert).toBeCalledWith('Your search must have only 1 (one) character');
    });
  });

  it('se escolhendo o filtro letter a lista é atualizada', async () => {
    renderWithRouterAndRedux(<App />, '/meals');

    await waitFor(() => {
      expect(screen.queryByText(/carregando.../i)).not.toBeInTheDocument();
    });

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });
    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const letterRadio = screen.queryByTestId(idLetter);
    const searchBtn = screen.queryByTestId(idexecbtn);

    act(() => {
      userEvent.type(searchInput, 'a');
      userEvent.click(letterRadio);
    });

    expect(searchInput.value).toBe('a');
    expect(letterRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    expect(global.fetch).toHaveBeenCalledWith(`https://www.themealdb.com/api/json/v1/1/search.php?f=${searchInput.value}`);

    await waitFor(() => {
      expect(screen.queryByText(/timbits/i)).not.toBeInTheDocument();
    });
    screen.debug();
  });
});

describe('Testando o componente SearchBar na página de Drinks', () => {
  it('se barra de pesquisa funciona', async () => {
    renderWithRouterAndRedux(<App />, '/drinks');

    expect(global.fetch).toHaveBeenCalled();

    await waitFor(() => {
      expect(screen.queryByText(/carregando.../i)).not.toBeInTheDocument();
    });
    expect(screen.queryByText(/kir/i)).toBeInTheDocument();

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });
    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const ingredientRadio = screen.queryByTestId('ingredient-search-radio');
    const searchBtn = screen.queryByTestId(idexecbtn);

    act(() => {
      userEvent.type(searchInput, 'salt');
      userEvent.click(ingredientRadio);
    });

    expect(searchInput.value).toBe('salt');
    expect(ingredientRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    expect(global.fetch).toHaveBeenCalledWith(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=${searchInput.value}`);

    await waitFor(() => {
      expect(screen.queryByText(/kir/i)).not.toBeInTheDocument();
    });
    screen.debug();
  });

  it('se ao selecionar o filtro name na barra de pesquisa a lista de receitas é atualizada', async () => {
    const { history } = renderWithRouterAndRedux(<App />, '/drinks');

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });
    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const nameRadio = screen.queryByTestId(idNameRadio);
    const searchBtn = screen.queryByTestId(idexecbtn);

    act(() => {
      userEvent.type(searchInput, 'grass skirt');
      userEvent.click(nameRadio);
    });

    expect(searchInput.value).toBe('grass skirt');
    expect(nameRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    expect(global.fetch).toHaveBeenCalledWith(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchInput.value}`);

    await waitFor(() => {
      const { pathname } = history.location;
      expect(pathname).toBe('/drinks/11433');
    });
    // screen.debug();
  });

  it('se escolhendo o filtro letter ao digitar mais de 1 letra, aparece um alert', async () => {
    renderWithRouterAndRedux(<App />, '/drinks');

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });
    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const letterRadio = screen.queryByTestId(idLetter);
    const searchBtn = screen.queryByTestId(idexecbtn);

    act(() => {
      userEvent.type(searchInput, 'aaa');
      userEvent.click(letterRadio);
    });

    expect(searchInput.value).toBe('aaa');
    expect(letterRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    await waitFor(() => {
      expect(global.alert).toBeCalledWith('Your search must have only 1 (one) character');
    });
  });

  it('se escolhendo o filtro letter a lista é atualizada', async () => {
    renderWithRouterAndRedux(<App />, '/drinks');

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });
    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const letterRadio = screen.queryByTestId(idLetter);
    const searchBtn = screen.queryByTestId(idexecbtn);

    act(() => {
      userEvent.type(searchInput, 'a');
      userEvent.click(letterRadio);
    });

    expect(searchInput.value).toBe('a');
    expect(letterRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    expect(global.fetch).toHaveBeenCalledWith(`https://www.thecocktaildb.com/api/json/v1/1/search.php?f=${searchInput.value}`);

    await waitFor(() => {
      expect(screen.queryByText(/kir/i)).not.toBeInTheDocument();
    });
    screen.debug();
  });

  it('se ao selecionar o filtro name e digitar errado, aparece um alert', async () => {
    renderWithRouterAndRedux(<App />, '/drinks');

    const btnSearch = screen.queryByTestId(dataTestidBtnSearch);
    act(() => {
      userEvent.click(btnSearch);
    });
    const searchInput = screen.queryByTestId(dataTestidSearchInput);
    const nameRadio = screen.queryByTestId(idNameRadio);
    const searchBtn = screen.queryByTestId(idexecbtn);

    act(() => {
      userEvent.type(searchInput, 'smashd');
      userEvent.click(nameRadio);
    });

    expect(searchInput.value).toBe('smashd');
    expect(nameRadio).toBeChecked();

    act(() => {
      userEvent.click(searchBtn);
    });

    await waitFor(() => {
      expect(global.alert).toBeCalledWith('Sorry, we haven\'t found any recipes for these filters.');
    });
  });
});
