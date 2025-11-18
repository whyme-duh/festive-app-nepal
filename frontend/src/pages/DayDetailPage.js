import React, {useEffect, useState} from 'react';
import {useParams, Link} from 'react-router-dom';
import axios from 'axios';
import { 
    Container, Typography, Box, Button, Alert, Chip, Card, Tab 
} from '@mui/material';
import parse from 'html-react-parser';


function DayDetailPage(){
    const {id, dayId} = useParams();
    const [days, setDay] = useState("");
    const [error, setError] = useState(null);

    useEffect(()=>{
        const fetchDays = async ()=>{
            try{
                const response = await axios.get(`http://127.0.0.1:8000/api/days/${dayId}/`);
                const data = response.data;
                if (data.festival != id){
                    setError("This day does not belong to the selected festival.")
                }
                setDay(data);
            }catch(e){
                console.log("Encountered some error", e)
            }
        }
        fetchDays();

    }, [id, dayId])

    if (error) return (
        <Container sx={{ mt: 5 }}>
            <Alert severity="error">{error}</Alert>
            <Button component={Link} to={`/festivals/${id}`} sx={{ mt: 2 }}>
                Return to Festival
            </Button>
        </Container>
    );

    return(<>
    {days.day_number}
    {parse(`${days.description}`)}
    </>);

}


export default DayDetailPage;