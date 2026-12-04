const URL = 'https://jsonplaceholder.typicode.com/todos?_limit=10';

export async function getTodos() {
  const response = await fetch(URL);

  if (!response.ok) {
    throw new Error('Request failed');
  }

  return response.json();
}
