import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

export default function ReadingListPage() {
  const { readingList, dispatch } = useReadingList();

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Reading List</h2>
        {readingList.length > 0 && (
          <button onClick={() => dispatch({ type: 'CLEAR_LIST' })} className="bg-red-500 text-white px-3 py-1 rounded text-sm">
            Clear All
          </button>
        )}
      </div>
      
      {readingList.length === 0 ? (
        <p className="text-gray-500">Your reading list is empty.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {readingList.map((book) => (
            <li key={book.id} className="flex justify-between items-center border p-4 rounded bg-gray-50">
              <div>
                <h3 className="font-bold">{book.title}</h3>
                <p className="text-sm text-gray-600">by {book.author}</p>
              </div>
              <button onClick={() => dispatch({ type: 'REMOVE_BOOK', payload: book.id })} className="text-red-500 hover:underline text-sm">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <Link to="/" className="inline-block mt-6 text-blue-600 hover:underline">&larr; Back to Catalog</Link>
    </div>
  );
}
