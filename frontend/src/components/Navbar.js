import React from 'react';
import {Link} from 'react-router-dom';


function Navbar(){
    return (
        <nav style={{display:'flex', justifyContent:'space-between'}}>
            <Link to='/' style={{margin:'10px'}}>Home</Link>
            <Link to='/festivals' style={{margin:'10px'}}>Festivals</Link>
            <Link to='/about' style={{margin:'10px'}}>About</Link>
        </nav>
    );
}

export default Navbar;