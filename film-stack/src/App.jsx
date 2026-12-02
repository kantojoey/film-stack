import { useState } from 'react'
import { toMinutes, toShowtimeMinutes, estimateStartTime, estimateEndTime } from './JS/util';
import './App.css'

function App() {

  // State Variables
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "",
      runtimeHours: "",
      runtimeMinutes: "",
      showtimeHours: "",
      showtimeMinutes: "",
      period: ""
    },
    {
      id: 2,
      title: "",
      runtimeHours: "",
      runtimeMinutes: "",
      showtimeHours: "",
      showtimeMinutes: "",
      period: ""
    }
  ]
  );

  const [trailerAllowance, setTrailerAllowance] = useState("20");
  const [breakLength, setBreakLength] = useState("");
  const [evalMessage, setEvalMessage] = useState("");

  function handleMovieChange(e, id) {

    const { name, value } = e.target;

    setMovies((prev) =>
      prev.map((mov) => (mov.id === id ? { ...mov, [name]: value } : mov)
      )
    );

    setEvalMessage("");
  };

  function handleTrailerAllowance(e) {
    setTrailerAllowance(e.target.value);
    setEvalMessage("");
  };

  function handleBreakAllowance(e) {
    setBreakLength(e.target.value);
    setEvalMessage("");
  };

  function buildEvalMessage(gap, desiredBreak) {
    let gapEval;
    let breakEval = "";
    const title1 = movies[0].title.trim() || "Movie 1";
    const title2 = movies[1].title.trim() || "Movie 2";

    if (gap < 0) {
      gapEval = `You do not have enough time for this double feature. ${title1} ends after ${title2} has already started!`;
    } else if (gap < 5) {
      gapEval = `Your double feature is technically feasible, but you may walk into ${title2} after it has already started!`;
    } else if (gap < 15) {
      gapEval = "You may have less than 15 minutes to get to your second movie, so best to hurry if you need to use the restroom or stock up on concessions!";
    } else if (gap <= 30) {
      gapEval = `Your double feature works! Feel free to stroll to the restroom or grab some food before heading in to watch ${title2}`;
    } else {
      gapEval = "Your double feature works but you may have a lengthy wait between movies. Kill some time or get ready to watch some trailers!"
    };

    if (desiredBreak > 0 && gap > 0) {

      if (desiredBreak > gap) {
        breakEval = ` Warning: Your ${gap}-minute break is less than your minumum preferred break length!`;
      }
      else {
        breakEval = ` Good news: Your ${gap}-minute break meets your preferred break length!`;
      }
    }
    let finalEval = gapEval + breakEval;
    return finalEval;
  }

  function handleCalculate() {
    // Movie 1 showtime and runtime
    let movie1Showtime = toShowtimeMinutes(movies[0].showtimeHours, movies[0].showtimeMinutes, movies[0].period);
    let movie1Runtime = toMinutes(movies[0].runtimeHours, movies[0].runtimeMinutes);
    let movie1Title = movies[0].title.trim() || "Movie 1";

    if(movie1Runtime <= 0) {
      setEvalMessage(`ERROR: Please set a valid runtime for ${movie1Title}`);
      return;
    }

    // Movie 2 showtime
    let movie2Showtime = toShowtimeMinutes(movies[1].showtimeHours, movies[1].showtimeMinutes, movies[1].period);
    // Account for Movie 2 starting after midnight
    if (movie1Showtime > movie2Showtime) {
      movie2Showtime += 1440;
    }

    // Estimate Movie 1 start time
    let movie1StartTime = estimateStartTime(movie1Showtime, trailerAllowance);

    // Estimate Movie 1 end time
    let movie1EndTime = estimateEndTime(movie1StartTime, movie1Runtime);

    // Estimate Movie 2 start time
    let movie2StartTime = estimateStartTime(movie2Showtime, trailerAllowance);

    // Calculate gap between end of Movie 1 and start of Movie 2
    let gap = movie2StartTime - movie1EndTime;
    setEvalMessage(buildEvalMessage(gap, Number(breakLength)));
  };

  return (
    <>
      <h1>FILMSTACK BY ALEXIS</h1>
      <form onSubmit={(e) => { e.preventDefault(); handleCalculate(); }}>
        {movies.map((movie) => (
          <fieldset key={movie.id}>
            <legend>
              <h2>{movie.title.trim() || `MOVIE ${movie.id}`}</h2>
            </legend>

            <div className='movie-title'>
              <input
                type='text'
                id={`movie-title-${movie.id}`}
                name='title'
                placeholder='Movie title...'
                value={movie.title}
                onChange={(e) => handleMovieChange(e, movie.id)}
              />
              <label htmlFor={`movie-title-${movie.id}`}>
                Title
              </label>
            </div>

            <section className='movie-times'>

              <div className='showtime'>
                <h3>Showtime</h3>
                <input
                  id={`showtimeHours-${movie.id}`}
                  type='number'
                  step='1'
                  name='showtimeHours'
                  min='1'
                  max='12'
                  value={movie.showtimeHours}
                  required
                  onChange={(e) => handleMovieChange(e, movie.id)}
                />
                <label htmlFor={`showtimeHours-${movie.id}`}>
                  Hours
                </label>
                <input
                  id={`showtimeMinutes-${movie.id}`}
                  type='number'
                  step='1'
                  name='showtimeMinutes'
                  min='0'
                  max='59'
                  value={movie.showtimeMinutes}
                  placeholder='00'
                  onChange={(e) => handleMovieChange(e, movie.id)}
                />
                <label htmlFor={`showtimeMinutes-${movie.id}`}>
                  Minutes
                </label>
                <select
                  id={`period-${movie.id}`}
                  name="period"
                  value={movie.period}
                  required
                  onChange={(e) => handleMovieChange(e, movie.id)}
                >
                  <option value="" disabled>--</option>
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
                <label htmlFor={`period-${movie.id}`}>
                  Period
                </label>
              </div>

              <div className='runtime'>
                <h3>Runtime</h3>
                <input
                  id={`runtimeHours-${movie.id}`}
                  type='number'
                  step='1'
                  name='runtimeHours'
                  min='0'
                  value={movie.runtimeHours}
                  required
                  onChange={(e) => handleMovieChange(e, movie.id)}
                />
                <label htmlFor={`runtimeHours-${movie.id}`}>
                  Hours
                </label>
                <input
                  id={`runtimeMinutes-${movie.id}`}
                  type='number'
                  step='1'
                  name='runtimeMinutes'
                  min='0'
                  max='59'
                  value={movie.runtimeMinutes}
                  placeholder='00'
                  onChange={(e) => handleMovieChange(e, movie.id)}
                />
                <label htmlFor={`runtimeMinutes-${movie.id}`}>
                  Minutes
                </label>
              </div>

            </section>
          </fieldset>
        ))}
        <fieldset>
          <legend>
            <h2>Trailers & Breaks</h2>
          </legend>
          <input
            id='trailerAllowance'
            type='number'
            step='1'
            name='trailerAllowance'
            min='0'
            max='59'
            placeholder='20'
            value={trailerAllowance}
            required
            onChange={handleTrailerAllowance}
          />
          <label htmlFor='trailerAllowance'>
            Trailer Allowance (minutes)
          </label>
          <input
            id='breakLength'
            type='number'
            step='1'
            name='breakLength'
            min='0'
            max='240'
            value={breakLength}
            placeholder='00'
            onChange={handleBreakAllowance}
          />
          <label htmlFor='breakLength'>
            Break Length (minutes, optional)
          </label>
        </fieldset>
        <button type='submit'>
          GO
        </button>
      </form>
      {evalMessage && <p>{evalMessage}</p>}
    </>
  )
}

export default App
