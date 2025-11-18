import logo from '../assets/festival.jpg';
import dashain from '../assets/images.jpg';
import axios from 'axios';
import {Link} from 'react-router-dom';
import './home.css';
import {useState, useEffect} from 'react';
import {Container, Card, CardContent, Typography, Button, Box, Grid, TextField, CardActionArea} from '@mui/material';



function Home(){
    const [festivals, setFestival] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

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

   
    const filteredFestivals = festivals.filter(festival => 
        festival.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
        <div className="banner">
            <img src={logo} alt="festival" className="festival-banner" />
            <div className="banner-text">
                <h1>Experience the Soul of Nepal's Celebrations</h1>
                <p>Your Guide to Ancient Traditions & Joyous Festivles</p>
            </div>
        </div>
        <div className="search-bar">
            <Box>
                <TextField 
                
                placeholder="Search for a festival (e.g., Dashain)..."
                variant="outlined"
                value={searchTerm} 
                onChange={(e)=>setSearchTerm(e.target.value)}/>
               
            </Box>
            <Grid container spacing={4}>
                {filteredFestivals.length > 0 ? (
                    filteredFestivals.map(festival => (
                        <Grid item key={festival.id} xs={12} sm={6} md={4}>
                            <Card 
                                sx={{ 
                                    height: '100%', 
                                    display: 'flex', 
                                    flexDirection: 'column',
                                    borderRadius: '16px',
                                    transition: '0.3s',
                                    '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 }
                                }}
                            >
                                <CardActionArea component={Link} to={`/festivals/${festival.id}`} sx={{ flexGrow: 1 }}>
                                    {festival.image ? (
                                        <Box 
                                            component="img"
                                            src={festival.image}
                                            alt={festival.name}
                                            sx={{ height: 200, width: '100%', objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <Box sx={{ height: 200, bgcolor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        </Box>
                                    )}

                                    <CardContent>
                                        <Typography gutterBottom variant="h5" component="div" fontWeight="bold">
                                            {festival.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{
                                            display: '-webkit-box',
                                            overflow: 'hidden',
                                            WebkitBoxOrient: 'vertical',
                                            WebkitLineClamp: 3, // Limits text to 3 lines
                                        }}>
                                            {festival.description.replace(/<[^>]+>/g, '') /* Strip HTML tags for preview */}
                                        </Typography>
                                    </CardContent>
                                </CardActionArea>
                            </Card>
                        </Grid>
                    ))
                ) : (
                    // Show this if search returns no results
                    <Container sx={{ textAlign: 'center', mt: 5 }}>
                        <Typography variant="h6" color="text.secondary">
                            No festivals found matching "{searchTerm}"
                        </Typography>
                    </Container>
                )}
            </Grid>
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