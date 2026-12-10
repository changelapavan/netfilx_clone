import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API_KEY = import.meta.env.VITE_API_KEY
const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL

console.log(import.meta.env)
console.log(API_KEY)
console.log(TMDB_BASE_URL)

export const getGenres = createAsyncThunk("netflix/genres", async () => {
  console.log('geted generes!')
  const response = await fetch(
    `${TMDB_BASE_URL}/genre/movie/list?api_key=${API_KEY}`
  );
  console.log(response);

  const data = await response.json();

  return data.genres;
});
const createArrayFromRawData = (array, moviesArray, genres) => {
  console.log('creating data from raw data!')
  array.forEach((movie) => {
    const movieGenres = movie.genre_ids
      .map((id) => genres.find((genre) => genre.id === id)?.name)
      .filter(Boolean);

    if (movie.backdrop_path) {
      moviesArray.push({
        id: movie.id,
        name: movie.original_name || movie.original_title,
        image: movie.backdrop_path,
        genres: movieGenres.slice(0, 3),
      });
    }
  });
};

const getRawData = async (api, genres, paging) => {
  console.log('get raw data executed!')
  const moviesArray = [];

  for (let i = 1; moviesArray.length < 60 && i < 10; i++) {
    const response = await fetch(`${api}${paging ? `&page=${i}` : ""}`);
    const result = await response.json();
    createArrayFromRawData(result.results, moviesArray, genres);
  }
  return moviesArray;
};

export const getMovies = createAsyncThunk("netflix/trending", async ({ type }, thunkApi) => {
    try {
      console.log('async thunk!')
      const {
        netflix: { genres },
      } = thunkApi.getState();

      const data = await getRawData(
        `${TMDB_BASE_URL}/trending/${type}/week?api_key=${API_KEY}`,
        genres,
        true
      );

      console.log("fetch successfully", data);
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message)
    }
  }
);

export const getMoviesbyGenres = createAsyncThunk("netflix/moviesbygenres", async ({genre, type }, thunkApi) => {
    try {
      console.log('async thunk! for movies by genres!')
      const {
        netflix: { genres },
      } = thunkApi.getState();

      const data = await getRawData(
        `${TMDB_BASE_URL}/discover/${type}?api_key=${API_KEY}&with_genres=${genre}`,
        genres,
      );

      console.log("fetch successfully", data);
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message)
    }
  }
);

export const getTvShowsbyGenres = createAsyncThunk("netflix/moviesbytvshows", async ({genre, type}, thunkApi) => {
    try {
      console.log('async thunk! for movies by tv shows!')
      const {
        netflix: { genres },
      } = thunkApi.getState();

      const data = await getRawData(
       `${TMDB_BASE_URL}/discover/${type}?api_key=${API_KEY}&with_genres=${genre}`,
        genres,
      );

      console.log("fetch successfully", data);
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message)
    }
  }
);
const netflixSlice = createSlice({
  name: "netflix",
  initialState: {
    movies: [],
    tvShows: [],
    genresLoaded: false,
    genres: [],
    moviesLoading: false,

  },
  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(getGenres.fulfilled, (state, action) => {
      (state.genres = action.payload), (state.genresLoaded = true);
    });

    builder.addCase(getMovies.fulfilled, (state, action) => {
      state.movies = action.payload;
    });

    builder.addCase(getMovies.rejected, (state, action) => {
      state.error = action.payload;
    });

   builder.addCase(getMovies.pending, (state) => {
    state.moviesLoading = true;
   })

   builder.addCase(getMoviesbyGenres.fulfilled, (state, action) => {
    state.movies = action.payload;
   })

   builder.addCase(getMoviesbyGenres.rejected, (state, action) => {
      state.error = action.payload;
    });

     builder.addCase(getTvShowsbyGenres.fulfilled, (state, action) => {
    state.tvShows = action.payload;
   })

   builder.addCase(getTvShowsbyGenres.rejected, (state, action) => {
      state.error = action.payload;
    });

   
  },
});

export default netflixSlice.reducer;
