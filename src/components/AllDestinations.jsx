import React from "react";
import "../styles/Destination.css";
import { Link } from "react-router-dom";

const destinations = [
  {
    id: 1,
    name: "Goa",
    image: "https://i0.wp.com/stampedmoments.com/wp-content/uploads/2023/09/palolem-beach-south-goa.jpg?fit=1024%2C768&ssl=1",
    description: "Golden beaches and breathtaking sunsets along the Arabian Sea.",
  },
  {
    id: 2,
    name: "Hyderabad",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/98/f7/df/charminar.jpg?w=1400&h=1400&s=1",
    description: "The City of Pearls — famous for Charminar, biryani, and rich culture.",
  },
  {
    id: 3,
    name: "Delhi",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/red-fort-delhi1-attr-hero?qlt=82&ts=1742170492880",
    description: "India’s capital — blend of history, heritage, and modern lifestyle.",
  },
  {
    id: 4,
    name: "Jaipur",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/c4/72/f6/jal-mahal-jaipur-tour.jpg?w=900&h=500&s=1",
    description: "The Pink City — home to Hawa Mahal, Amer Fort, and royal palaces.",
  },
  {
    id: 5,
    name: "Mumbai",
    image: "https://cdn.britannica.com/26/84526-050-45452C37/Gateway-monument-India-entrance-Mumbai-Harbour-coast.jpg",
    description: "City that never sleeps — Marine Drive, Gateway of India, and Bollywood vibes.",
  },
  {
    id: 6,
    name: "Kerala",
    image: "https://keralatourism.travel/images/destinations/headers/alleppey-kerala-tourism-entry-fee-timings-holidays-reviews-header.jpg",
    description: "God’s Own Country — houseboats, backwaters, and peaceful greenery.",
  },
  {
    id: 7,
    name: "Manali",
    image: "https://discoverkullumanali.in/wp-content/uploads/2019/10/Tourists-enjoy-snow-at-Rohtang-pass-6.jpg",
    description: "Himalayan beauty — snow peaks, adventure, and Solang Valley fun.",
  },
  {
    id: 8,
    name: "Kolkata",
    image: "https://lp-cms-production.imgix.net/2019-06/80840681.jpg?auto=format,compress&q=72&w=1095&fit=crop&crop=faces,edges",
    description: "The City of Joy — Howrah Bridge, trams, and colonial charm.",
  },
  {
    id: 9,
    name: "Ladakh",
    image: "https://imgcld.yatra.com/ytimages/image/upload/v1517480778/AdvNation/ANN_DES95/ann_top_Ladakh_buV00Q.jpg",
    description: "Land of high passes — monasteries, Pangong Lake, and adventure routes.",
  },
  {
    id: 10,
    name: "Ooty",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReeiFXYk9MenWnhMYj3rsbmJ_fNRtl6ggo2A&s",
    description: "Queen of hill stations — tea gardens, misty hills, and toy train rides.",
  },
  {
    id: 11,
    name: "Varanasi",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/manikarnika-ghat-city-hero?qlt=82&ts=1727959374496",
    description: "Spiritual capital of India — Ganga Aarti and ancient temples.",
  },
  {
    id: 12,
    name: "Rishikesh",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOQq22qyvQV3yOEo2divldEXf4jVxnGr3wHw&s",
    description: "Yoga capital — serene riverbanks and adventure on the Ganges.",
  },
];

const AllDestinations = () => {
  return (
    <div className="destinations-page">
      <h2 className="dest-title">🌍 Popular Destinations</h2>
      <p className="dest-subtitle">
        Discover India’s most iconic travel destinations.
      </p>

      <div className="dest-grid">
        {destinations.map((dest) => (
          <div key={dest.id} className="dest-card">
            <img src={dest.image} alt={dest.name} className="dest-img" />
            <h3>{dest.name}</h3>
            <p>{dest.description}</p>
            <Link
  to={`/destination/${dest.name.toLowerCase().replace(/\s+/g, "-")}`}
  className="explore-btn"
>
  Explore
</Link>


          </div>
        ))}
      </div>
    </div>
  );
};

export default AllDestinations;
