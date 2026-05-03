'use client'
import Link from "next/link";
import "bootstrap/dist/css/bootstrap.min.css"; // Import bootstrap CSS

import { useSearchParams } from 'next/navigation'
import React, {memo, useMemo, useState} from "react";
import MovieCard from "@/components/MovieCard";
import { Suspense } from 'react';
import './styles.css';

//memoization prevents reload and im tight on time so thats a issue

if (!process.env.REACT_APP_TMDB_KEY || !process.env.REACT_APP_TMDB_READ_TOKEN ) {
    console.error("Missing API key!");
    throw new Error("Missing API key!");
}

const REACT_APP_TMDB_READ_TOKEN = process.env.REACT_APP_TMDB_READ_TOKEN

const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${REACT_APP_TMDB_READ_TOKEN}`
    },
    cache: "force-cache"
};

export default function SearchPage() {

    const searchParams = useSearchParams();
    const searchData = searchParams.get("query");
    const [moviesData, setMoviesData] = useState([]);

    const query = searchData ? `&query=${searchData}` : '';
    const link = `https://api.themoviedb.org/3/search/movie?include_adult=false&language=en-US${query}`;

    memo(fetch(link, options)
        .then(res => res.json())
        .then(res => {
            console.log(res.results);
            setMoviesData(res.results);
        })
        .catch(err => console.error(err)))

    //const data = getMovies(link, options, setMoviesData).results;

    return (<>
        <h2>Search Results</h2>
        <Suspense fallback={<Loading/>}>
            <MovieList movies={moviesData} />
        </Suspense>
    </>);
};

function Loading() {
    // Define the Loading UI here
    return <div>Loading...</div>
}

const MovieList = function MovieList({movies}) {
    console.log(' Render de MovieList');
    //console.log(movies);

    return (
        <ul className="movieList">
            {movies?.map((movie) => (
                <li key={movie.title + "" + movie.id}>
                    <Link className='cardLink' href={`/movie/${movie.id}`}>
                        <MovieCard data={movie}/>
                    </Link>
                </li>
            ))}
        </ul>
    );
};
async function getMovies(link, options, setMoviesData) {
    const res = await fetch(link, options);
    const data = await res.json();
    console.log({
        res: res,
        data: data.results
    });
    setMoviesData(data.results);
    return data.results;
}