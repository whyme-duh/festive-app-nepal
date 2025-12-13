import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {
  Card,
  Container,
  Grid,
  CardContent,
  Typography,
  Button,
  TextField,
  Box,
} from '@mui/material';
import FestivalIcon from '@mui/icons-material/Festival';


function Festivals(){

    const [loading, setLoading] = useState(true);
    const [festivals, setFestivals] = useState("");


    
    useEffect(()=>{
        const fetchFestivals = async () =>{
            try{
                const response = await axios.get("http://127.0.0.1:8000/api/festivals/");
                setFestivals(response.data);
            }catch(error){
                console.error("There is some error.", error);
            }finally{
                setLoading(false);
            }
        };
        fetchFestivals();
    }, [])

  

    if(loading){
        return <Typography variant = "p">
                Loading...
        </Typography>
    }

    return (
        <>
        <Container maxWidth="200px" sx={{marginTop:'2em'}}>
            <Card>
                <CardContent>
                    <Typography variant='h4' component='h5' gutterBottom align='center'>
                        <FestivalIcon fontSize='small' sx={{verticalAlign:'middle', marginRight:1}}></FestivalIcon>
                        Festivals Of Nepal
                    </Typography>
                </CardContent>
            </Card>
        </Container>
      
        <div className="festival-list">
            {festivals.map(festival =>(
                <div key={festival.id} style={{border:'1px solid black', margin:'1em'}}>
                    <h2>{festival.name} Festival</h2>
                    <p>{festival.sub_header}</p>

                </div>
            ))}
        </div>
        </>
    );
}

export default Festivals;