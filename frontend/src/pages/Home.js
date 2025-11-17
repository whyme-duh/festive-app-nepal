import logo from '../assets/festival.jpg';
import dashain from '../assets/images.jpg';
import axios from 'axios';
import {Link} from 'react-router-dom';
import './home.css';
import {useState, useEffect} from 'react';
import {Container, Card, CardContent, Typography, Button} from '@mui/material';



function Home(){
    const [festivals, setFestival] = useState([]);

    useEffect(()=>{
        const fetchFestivals = async ()=>{
            try{
                const response = await axios.get("http://127.0.0.1:8000/api/festivals/");
                setFestival(response.data);
            }catch(error){
                console.log(error);
            }
        };
        fetchFestivals();
    }, [])
    return (
        <>
        <div className="banner">
            <img src={logo} alt="festival" className="festival-banner" />
            <div className="banner-text">
                <h1>Experience the Soul of Nepal's Celebrations</h1>
                <p>Your Guide to Ancient Traditions & Joyous Festivles</p>
            </div>
        </div>
        <div className="upcoming-festivals">
            <h1>Upcoming Festivals of Nepal</h1>
            <Container sx={{display:'flex', justifyContent:'space-between', gap:'1em', marginTop:'2em'}}>
            {festivals.map(festival =>(
                    <Card  component={Link} to={`/festivals/${festival.id}`} variant='outlined' sx={{maxWidth:400, width:400, borderRadius:'10px'}} >
                        <CardContent>
                            <img src={dashain} alt="logo" style={{width:'100%', borderRadius:'10px'}}/>
                            <Typography variant='h5' sx={{marginTop:'0.25em'}}>{festival.name}</Typography>
                            <Typography variant='p'>{festival.sub_header}</Typography>
                            <Typography variant='h5' sx={{color:"orange", fontSize:"1em", marginTop:"2em", float:"right"}}>{festival.month_of_festival}</Typography>
                        </CardContent>
                    </Card>
            ))}
            </Container>
            <Button sx={{marginTop:'2em'}}> Explore other Festivals</Button>
            
        </div>
        </>
    );
}

export default Home;