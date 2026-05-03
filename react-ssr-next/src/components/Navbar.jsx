'use client'
import React from "react";
import "./NavBar.css";
import Link from 'next/link';
import {router} from "next/client";
import {Router} from "next/router";

export default function NavBar () {
    const [searchQuery, setSearchQuery] = React.useState('');

   const handleSubmit = (event) => {
       console.log(event);
       //router.push(`/search?query=${searchQuery}`);
/*       Router.push({
           url: `/search?query=${searchQuery}`,
       })*/
    }

    function handleChange(e) {
        setSearchQuery(e.target.value);

    }
    return (<nav className="navbar navbar-expand navbar-dark bg-dark"><Link className="navbar-brand" href={"/"}>REACT SSR Movie App</Link><div className="collapse navbar-collapse" id="navbarSupportedContent">
            <form className="form-inline my-2 my-lg-0" >
                <input className="form-control mr-sm-2" type="search" placeholder="Search" aria-label="Search" value={searchQuery} onChange={handleChange}/>
                <button className="btn btn-outline-success my-2 my-sm-0" type="submit">
                    <Link className="nav-link" href={`/search?query=${searchQuery}`}>Search</Link></button>
            </form>
    </div>
    </nav>);
}