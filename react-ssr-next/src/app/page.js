import "bootstrap/dist/css/bootstrap.min.css"; // Import bootstrap CSS

if (!process.env.REACT_APP_TMDB_KEY || !process.env.REACT_APP_TMDB_READ_TOKEN ) {
    console.error("Missing API key!");
    throw new Error("Missing API key!");
}
else console.log({
    REACT_APP_TMDB_KEY: process.env.REACT_APP_TMDB_KEY,
    REACT_APP_TMDB_READ_TOKEN: process.env.REACT_APP_TMDB_READ_TOKEN
})

export default function Home() {

/*    useEffect(() => {
        require("bootstrap/dist/js/bootstrap.bundle.min.js");
    }, []);*/

  return (
      <h2>Home Page</h2>
  );
}
