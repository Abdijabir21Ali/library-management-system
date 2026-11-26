import { createContext, useReducer, useEffect, useContext } from 'react';

const ReadingListContext = createContext();

const initialState = JSON.parse(localStorage.getItem('readingList')) || [];

function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      if (state.find((b) => b.id === action.payload.id)) return state; // Prevent duplicates
      return [...state, action.payload];
    case "REMOVE_BOOK":
      return state.filter((b) => b.id !== action.payload);
    case "CLEAR_LIST":
      return [];
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, initialState);

  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}

// Custom hook for easy consumption
export function useReadingList() {
  return useContext(ReadingListContext);
}
