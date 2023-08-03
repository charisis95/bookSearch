// Prompt the user for the book name
document.getElementById('search-form').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form submission

  const bookName = document.getElementById('book-input').value;
  const error404 = document.querySelector('.not-found');

  const apiUrl = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(bookName)}`;

  if (bookName === '') {
    showError();
    return;
  } else {
    hideError();
  }

  // Fetch data from the API
  fetch(apiUrl)
    .then(response => response.json()) // Parse the response as JSON
    .then(data => {
      displayBooks(data.items);
    })
    .catch(error => {
      handleFetchError(error);
    });
});

function showError() {
  $('.search-container').addClass('with-error');
  const error404 = document.querySelector('.not-found');
  error404.style.display = 'block';
  error404.classList.add('fadeIn');
}

function hideError() {
  $('.search-container').removeClass('with-error');
  const error404 = document.querySelector('.not-found');
  error404.style.display = 'none';
}

function displayBooks(books) {
  const bookContainer = document.querySelector('.book-container');
  bookContainer.innerHTML = ''; // Clear previous book elements

  books.forEach(book => {
    const { title, description, imageLinks, previewLink } = book.volumeInfo;

    // Create a book element
    const bookElement = document.createElement('div');
    bookElement.className = 'book';

    // Create and append image
    const imageElement = document.createElement('img');
    imageElement.src = imageLinks?.thumbnail || 'placeholder.jpg';
    imageElement.alt = 'Book Cover';
    bookElement.appendChild(imageElement);

    // Create and append title
    const titleElement = document.createElement('h2');
    titleElement.textContent = title;
    bookElement.appendChild(titleElement);

    // Create and append description
    const descriptionElement = document.createElement('div');
    descriptionElement.className = 'text-container';
    descriptionElement.textContent = description || 'No description available';
    bookElement.appendChild(descriptionElement);

    // Create and append anchor
    const anchorElement = document.createElement('a');
    anchorElement.className = 'link';
    anchorElement.href = previewLink;
    anchorElement.textContent = 'View Book';
    bookElement.appendChild(anchorElement);

    // Append book element to the book container
    bookContainer.appendChild(bookElement);
  });
}

function handleFetchError(error) {
  console.error('Error:', error);
}