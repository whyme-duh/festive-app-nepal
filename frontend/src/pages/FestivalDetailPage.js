
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { 
    Container, Typography, Box, Button, Paper, Chip, Tabs, Tab 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EventIcon from '@mui/icons-material/Event';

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
        <Container maxWidth="md" sx={{ pb: 10 }}>
            <Button component={Link} to="/" startIcon={<ArrowBackIcon />} sx={{ my: 3 }}>
                Back to List
            </Button>

            <Paper elevation={0} sx={{ mb: 4, bgcolor: 'transparent' }}>
                {festival.image && (
                    <img 
                        src={festival.image} 
                        alt={festival.name} 
                        style={{ width: '100%', maxHeight: '350px', objectFit: 'cover', borderRadius: '12px' }} 
                    />
                )}
                <Typography variant="h3" component="h1" fontWeight="bold" sx={{ mt: 2 }}>
                    {festival.name}
                </Typography>
                {festival.start_date && (
                    <Chip icon={<EventIcon />} label={festival.start_date} color="primary" variant="outlined" sx={{ mt: 1 }} />
                )}
            </Paper>

            {/* --- TABS NAVIGATION --- */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs 
                    value={currentTab} 
                    onChange={handleTabChange} 
                    variant="scrollable" // Allows scrolling if there are many days (like Dashain)
                    scrollButtons="auto"
                >
                    {/* The first tab is always "Overview" */}
                    <Tab label="Overview" />
                    
                    {/* Generate a Tab for each Day dynamically */}
                    {festival.days && festival.days.map((day, index) => (
                        <Tab key={day.id} label={day.day_number || `Day ${index + 1}`} />
                    ))}
                </Tabs>
            </Box>

            {/* --- CONTENT AREA --- */}
            
            {/* Content 1: The Overview (Tab 0) */}
            <div role="tabpanel" hidden={currentTab !== 0}>
                {currentTab === 0 && (
                    <Box>
                        <Typography variant="h5" gutterBottom>About the Festival</Typography>
                        <Typography paragraph>{festival.description}</Typography>
                        
                        <Typography variant="h5" gutterBottom sx={{ mt: 3 }}>Main Rituals</Typography>
                        <Typography 
                            component="div" 
                            dangerouslySetInnerHTML={{ __html: festival.rituals }} 
                        />
                    </Box>
                )}
            </div>

            {/* Content 2: The Specific Days (Tabs 1, 2, 3...) */}
            {festival.days && festival.days.map((day, index) => (
                <div 
                    role="tabpanel" 
                    hidden={currentTab !== index + 1} // index + 1 because 0 is Overview
                    key={day.id}
                >
                    {currentTab === (index + 1) && (
                        <Box sx={{ animation: 'fadeIn 0.5s' }}>
                            <Typography variant="h4" gutterBottom color="primary">
                                {day.day_number}
                            </Typography>
                            
                            {/* Render the Rich Text for this specific day */}
                            <Typography 
                                component="div" 
                                sx={{ 
                                    '& img': { maxWidth: '100%', height: 'auto' }, // CSS to make rich text images responsive
                                    fontSize: '1.1rem', 
                                    lineHeight: 1.8 
                                }}
                                dangerouslySetInnerHTML={{ __html: day.description }} 
                            />
                        </Box>
                    )}
                </div>
            ))}

        </Container>
    );
}

export default FestivalDetailPage;