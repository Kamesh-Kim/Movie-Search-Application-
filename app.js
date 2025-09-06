let api = 'https://www.omdbapi.com/?apikey=61e576a4&t='


let title = document.querySelector('#title')
let desc = document.querySelector('#desc')
let year = document.querySelector('#year')
let released = document.querySelector('#released')
let duration = document.querySelector('#duration')
let genre = document.querySelector('#genre')
let director = document.querySelector('#director')
let actor = document.querySelector('#actor')
let language = document.querySelector('#language')
let award = document.querySelector('#award')
let rating = document.querySelector('#rating')
let poster = document.querySelector('#poster')
let container = document.querySelector('#container')
let suggestion = document.querySelector('.suggestion')


let error = document.querySelector('#error')
container.classList.add('hidden')


search=()=>{
    let movieInput = document.querySelector('#movieInput')
    let query = api + movieInput.value

    fetch(query).then((data)=>{
        return data.json()
    }).then((data)=>{

        error.innerHTML = '';
        if(data.Error === 'Movie not found!'){
            error.innerText = 'Movie not found!'

        }

        else{
            container.classList.remove('hidden')
           
            
            title.innerText = data.Title;
            desc.innerText = data.Plot
            year.innerText = data.Year
            released.innerText = data.Released
            duration.innerText = data.Runtime
            genre.innerText = data.Genre
            director.innerText = data.Director
            actor.innerText = data.Actors
            language.innerText = data.Language
            award.innerText = data.Awards
            rating.innerText = data.imdbRating
            poster.src = data.Poster

            suggestion.classList.remove('hidden');
            if (data.imdbRating >= 7) {
                suggestion.innerText = 'Worth watching';
                suggestion.style.backgroundColor = '#28a745'; // Green
                suggestion.style.color = 'white'; // Ensure text contrast
            } else if (data.imdbRating >= 5 && data.imdbRating < 7) {
                suggestion.innerText = 'Average to watch';
                suggestion.style.backgroundColor = '#ffc107'; // Yellow
                suggestion.style.color = 'white'; // Text contrast
            } else {
                suggestion.innerText = 'Waste of time';
                suggestion.style.backgroundColor = '#dc3545'; // Red
                suggestion.style.color = 'white'; // Text contrast
            }

        }

    })

    
}