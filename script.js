// Selecting the necessary DOM elements
const searchForm = document.querySelector('form');
const movieContainer = document.querySelector('.movie-container');
const inputBox = document.querySelector('.inputBox');


// Function to fetch movie details from the OMDB API
const getMovieInfo = async (movie) => {
    try{
        const myapiKey = "f671bfc8"; // OMDB API key
    const url = `https://www.omdbapi.com/?apikey=${myapiKey}&t=${movie}`;

    const response = await fetch(url); // Fetching data from the API
    const data = await response.json(); // Parsing the response as JSON

    console.log(data); // Logging the data to the console for debugging
    showMovieData(data); // Calling the function to display movie details
    }
    catch(error){
        showErrorMessage("No movie found!! Please try again...");
    }
}

// Function to display movie details on the webpage
const showMovieData = (data) => {
    
    movieContainer.innerHTML = ''; // Clearing previous movie details
    movieContainer.classList.remove('noBackground'); // Removing the noBackground class to show the movie details

    //Use destructuring to extract the required properties from the data object
    const { Title, Year, Released, Runtime, imdbRating, Genre, Actors, Plot, Language, Country, Director, Poster } = data;


    // Creating a new div element for the movie Title and ratings also the main container for the movie details
    const movieElement = document.createElement('div');
    movieElement.classList.add('movie-info'); // Adding a class for styling
    movieElement.innerHTML = `<h2>${Title}</h2>
                              <p>${imdbRating} ⭐</p>`;



    // Creating a new paragraph element for the movie genre                          
    const movieGenreElement = document.createElement('div');
    movieGenreElement.classList.add('movie-genre');

    Genre.split(',').forEach(elememt => {
        const p = document.createElement('p');
        p.innerText = elememt;
        movieGenreElement.appendChild(p);
    });
    movieElement.appendChild(movieGenreElement); // Appending the genre to the movie element


    // Creating a new div element for the movie details                          
    const movieDetailsElement = document.createElement('div');
    movieDetailsElement.classList.add('movie-details');
    movieDetailsElement.innerHTML = `<p><strong>Year:</strong> ${Year}</p>
                                     <p><strong>Released Date:</strong> ${Released}</p>
                                     <p><strong>Duration:</strong> ${Runtime}</p>
                                     <p><strong>Cast:</strong> ${Actors}</p>
                                     <p><strong>Plot:</strong> ${Plot}</p>
                                     <p><strong>Language:</strong> ${Language}</p>
                                     <p><strong>Country:</strong> ${Country}</p>
                                     <p><strong>Director:</strong> ${Director}</p>`;

    movieElement.appendChild(movieDetailsElement); // Appending the movie details to the movie element    

    // Creating a new div element for the movie poster                          
    const moviePosterElement = document.createElement('div');
    moviePosterElement.classList.add('movie-poster');
    moviePosterElement.innerHTML = `<img src="${Poster}" alt="Movie Poster">`;


    movieContainer.appendChild(moviePosterElement); // Appending the poster to the movie container
    movieContainer.appendChild(movieElement); // Appending the movie details to the movie container

}

//Display to show error message
const showErrorMessage = (message) => {
    movieContainer.innerHTML = `<h2>${message}</h2>`; // Display a message if the input is empty
    movieContainer.classList.add('noBackground'); // Add the noBackground class to hide the movie details
}


//Adding event listener to the form submission
searchForm.addEventListener('submit', (e) => {

    e.preventDefault();  // Prevent the default form submission behavior
    //console.log(inputBox.value); // Logging the input box value to the console for debugging 

    const movieName = inputBox.value.trim(); // Get the trimmed value of the input box

    if (movieName !== '') { // Check if the movie name is not empty
        getMovieInfo(movieName); // Call the function to fetch movie details
    }
    else{
        showErrorMessage("Please enter a movie name to get movie information."); // Show an error message if the input is empty
    }
});