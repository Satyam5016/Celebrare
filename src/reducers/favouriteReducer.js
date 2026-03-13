export const ADD_FAVOURITE = 'ADD_FAVOURITE';
export const REMOVE_FAVOURITE = 'REMOVE_FAVOURITE';
export const TOGGLE_FAVOURITE = 'TOGGLE_FAVOURITE';

export const initialState = JSON.parse(localStorage.getItem('favourites')) || [];

export const favouriteReducer = (state, action) => {
  let newState;
  switch (action.type) {
    case ADD_FAVOURITE:
      if (state.find(photo => photo.id === action.payload.id)) return state;
      newState = [...state, action.payload];
      break;
    case REMOVE_FAVOURITE:
      newState = state.filter(photo => photo.id !== action.payload.id);
      break;
    case TOGGLE_FAVOURITE:
      const exists = state.find(photo => photo.id === action.payload.id);
      if (exists) {
        newState = state.filter(photo => photo.id !== action.payload.id);
      } else {
        newState = [...state, action.payload];
      }
      break;
    default:
      return state;
  }
  localStorage.setItem('favourites', JSON.stringify(newState));
  return newState;
};
