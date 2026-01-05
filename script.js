const API_KEY = '58231f7e1a17107dfa8944b9a3612510';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const moviesContainer = document.getElementById('movies-container');
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');

// 영화 데이터 가져오기
async function fetchMovies() {
    try {
        loadingElement.style.display = 'block';
        errorElement.style.display = 'none';
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        loadingElement.style.display = 'none';
        
        if (data.results && data.results.length > 0) {
            displayMovies(data.results);
        } else {
            showError('현재 상영중인 영화를 찾을 수 없습니다.');
        }
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        loadingElement.style.display = 'none';
        showError('영화 정보를 불러오는데 실패했습니다. 나중에 다시 시도해주세요.');
    }
}

// 영화 카드 표시
function displayMovies(movies) {
    moviesContainer.innerHTML = '';
    
    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesContainer.appendChild(movieCard);
    });
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}${movie.poster_path}` 
        : 'https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image';
    
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    
    card.innerHTML = `
        <img src="${posterPath}" alt="${movie.title}" class="movie-poster" loading="lazy">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-rating">⭐ ${rating}</div>
        </div>
    `;
    
    return card;
}

// 에러 메시지 표시
function showError(message) {
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', fetchMovies);

