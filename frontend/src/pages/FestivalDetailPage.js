
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
    Container, Typography, Box, Button, Paper, Chip, Card, CardContent
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EventIcon from '@mui/icons-material/Event';
import parse from 'html-react-parser';

function FestivalDetailPage() {
    const { id } = useParams();
    const [festival, setFestival] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // New State: To track which Tab is active (0 = Overview, 1 = Day 1, etc.)
    const [currentTab, setCurrentTab] = useState(0);

    useEffect(() => {
        const fetchFestival = async () => {
            try {
                const response = await axios.get(`http://127.0.0.1:8000/api/festivals/${id}/`);
                setFestival(response.data);
            } catch (error) {
                console.error("Error fetching details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFestival();
    }, [id]);

    const handleTabChange = (event, newValue) => {
        setCurrentTab(newValue);
    };

    if (loading) return <Typography sx={{ p: 5 }}>Loading...</Typography>;
    if (!festival) return <Typography sx={{ p: 5 }}>Not found.</Typography>;

    return (
        <Container maxWidth="lg" sx={{ pb: 10 }}>
            

            <Paper elevation={0} sx={{ mb: 4, bgcolor: 'transparent' }}>
                <Typography variant="h3" component="h1" fontWeight="bold" sx={{ mt: 2 }} align='left'>
                    {festival.name}
                </Typography>
                <Typography variant="p" component="p" fontWeight="bold" sx={{ mt: 2 }} align='left'>
                    {festival.month_of_festival}
                </Typography>
                {festival.start_date && (
                    <Chip icon={<EventIcon />} label={festival.start_date} color="primary" variant="outlined" sx={{ mt: 1 }} />
                )}
            </Paper>

            <Box>
                <Typography align='left'>{parse(`${festival.description}`)}</Typography>
                
            </Box>
            <Container maxWidth="lg" sx= {{display:'flex',  mt: 3 , flexDirection:'row',gap:'1em',justifyContent:'start', flexWrap:'wrap'}} >
                
            {festival.days && festival.days.map((day) => (
            <Card sx={{ animation: 'fadeIn 0.5s',width:'30%' }} component={Link} to={`/festivals/${festival.id}/days/${day.id}`}>
                <CardContent sx={{}}>
                    <img src="https://cdn-ildnegm.nitrocdn.com/KXxKXooeoKkfrapbonFlAAfUPSzqadeE/assets/images/optimized/rev-123fa1a/www.magicalnepal.com/wp-content/uploads/2024/12/Dashain-Festival-3.png" alt="" />
                    <Typography>
                        {day.day_number}
                    </Typography>
                </CardContent>
            </Card>
            ))}
            </Container>
            
           
           

        </Container>
    );
}

export default FestivalDetailPage;