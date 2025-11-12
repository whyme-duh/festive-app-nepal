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

    const [festivals, setFestivals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newName, setnewName] = useState("");
    const [newDesc, setnewDesc] = useState("");


    
    useEffect(()=>{
        const fetchFestivals = async () =>{
            try{
                const response = await axios.get("http://127.0.0.1:8000/api/festivals/");
                console.log("Response", response);
                setFestivals(response.data);
            }catch(error){
                console.error("There is some error.", error);
            }finally{
                setLoading(false);
            }
        };
        fetchFestivals();
    }, [])

    const addFestival = async (e) =>{
        e.preventDefault();
        try{
            const response = await axios.post("http://127.0.0.1:8000/api/festivals/", {
                name: newName,
                description: newDesc
            });
            setFestivals([...festivals, response.data]);
            setnewName("");
            setnewDesc("");

        }catch(error){
            console.error("Error while creating festival. Try again later!", error);
        }
    };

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
        <Container maxWidth="200px" sx={{marginTop:'2em'}}>
            <Box component="form" onSubmit={addFestival} sx={{mb:1, p:3,border:'1px solid black', borderRadius:'5px'}}>
                <Typography variant='p'>Add New Festival</Typography>
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={5}>
                        <TextField fullWidth
                        label="Festival Name" variant="outlined" value={newName} onChange={(e) => setnewName(e.target.value)} required></TextField>
                    </Grid>
                    <Grid item xs={12} sm={5}>
                        <TextField fullWidth
                        label="Festival Descripption" variant="outlined" value={newDesc} onChange={(e) => setnewDesc(e.target.value)} required></TextField>
                    </Grid>
                    <Button type='submit'>Add</Button>
                </Grid>
            </Box>
        </Container>
        <div className="festival-list">
            {festivals.map(festival =>(
                <div key={festival.id} style={{border:'1px solid black', margin:'1em'}}>
                    <h2>{festival.name} Festival</h2>
                    <p>{festival.description}</p>

                </div>
            ))}
        </div>
        </>
    );
}

export default Festivals;