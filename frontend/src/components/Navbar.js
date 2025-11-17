import React from 'react';
import {Link} from 'react-router-dom';
import logo from '../assets/parvasutra.png';


function Navbar(){
    return (
        <nav style={{display:'flex', justifyContent:'space-evenly', backgroundColor:'#fdfcfd', alignItems:'center'}} className='font-bold h-25'>
            <Link to='/' style={{margin:'10px'}}><img src={logo} className="w-50 h-25"/></Link>
            <div className="sideButton">
                <Link to='/' style={{margin:'10px'}}>Home</Link>
                <Link to='/festivals' style={{margin:'10px'}}>All Festivals</Link>
                <Link to='/festivals' style={{margin:'10px'}}>Blogs</Link>
                <Link to='/about' style={{margin:'10px'}}>About</Link>
            </div>
        </nav>
    );
}

export default Navbar;