import  { useState, useEffect } from 'react';
import axios from 'axios';
import { apiUrl, resolveMediaUrl } from '../config/api';
import CandleLoader from './CandleLoader';

const HeroSlider = () => {
    const [promotions, setPromotions] = useState([]);

    useEffect(() => {
        axios.get(apiUrl('api/promotions'))
            .then(response => {
                setPromotions(response.data);
            })
            .catch(error => {
                console.error('Error fetching promotions:', error);
            });
    }, []);

    return (
        <div className="hero-slider">
            {promotions.length > 0 ? (
                <div className="slider">
                    {promotions.map((promo, index) => (
                        <div key={index} className="slide">
                            <img src={resolveMediaUrl(promo.media || promo.image)} alt={promo.title} />
                            <div className="slide-content">
                                <h2>{promo.title}</h2>
                                <p>{promo.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <CandleLoader size="sm" label="Preparing sanctuary showcase..." />
            )}
        </div>
    );
};

export default HeroSlider;
