import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../styles/Destination.css";

const destinationData = {
  goa: {
    name: "Goa",
    image: "https://i0.wp.com/stampedmoments.com/wp-content/uploads/2023/09/palolem-beach-south-goa.jpg?fit=1024%2C768&ssl=1",
    about: "Goa is India's tropical paradise, famous for golden beaches, vibrant nightlife, and coastal cuisine.",
    attractions: ["Baga Beach", "Fort Aguada", "Anjuna Market", "Dudhsagar Falls"],
    hotels: ["Taj Exotica", "Marriott Resort", "Planet Hollywood Goa", "Beach Bay Inn"],
    food: ["Vinayak Family Restaurant", "Fisherman’s Wharf", "Thalassa", "Pousada by the Beach"],
    bestTime: "November to February",
    travel: "Best reached by train or flight. Rent scooters locally."
  },
  hyderabad: {
    name: "Hyderabad",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0f/98/f7/df/charminar.jpg?w=1400&h=1400&s=1",
    about: "Hyderabad, the City of Pearls, combines history and modernity — home to Charminar, Golconda Fort, and biryani.",
    attractions: ["Charminar", "Golconda Fort", "Ramoji Film City", "Hussain Sagar"],
    hotels: ["ITC Kakatiya", "Taj Falaknuma Palace", "Novotel", "Marriott Hyderabad"],
    food: ["Paradise Biryani", "Bawarchi", "Cafe Bahar", "Shah Ghouse"],
    bestTime: "October to February",
    travel: "Well-connected by flights, trains, and metro within the city."
  },
  delhi: {
    name: "Delhi",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/red-fort-delhi1-attr-hero?qlt=82&ts=1742170492880",
    about: "Delhi, the capital of India, is a vibrant blend of Mughal history, modern charm, and bustling markets.",
    attractions: ["Red Fort", "Qutub Minar", "India Gate", "Lotus Temple"],
    hotels: ["The Leela Palace", "Taj Mahal Hotel", "The Lalit", "Hotel Imperial"],
    food: ["Karim’s", "Paranthe Wali Gali", "Saravana Bhavan", "SodaBottleOpenerWala"],
    bestTime: "October to March",
    travel: "Metro is best for city travel. Well-connected via air and train."
  },
  jaipur: {
    name: "Jaipur",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/c4/72/f6/jal-mahal-jaipur-tour.jpg?w=900&h=500&s=1",
    about: "Jaipur, the Pink City, is famous for royal palaces, forts, and vibrant markets filled with handicrafts.",
    attractions: ["Amber Fort", "Hawa Mahal", "City Palace", "Jantar Mantar"],
    hotels: ["ITC Rajputana", "Hilton Jaipur", "Umaid Bhawan", "Fairmont Jaipur"],
    food: ["LMB Restaurant", "Peacock Rooftop", "Rawat Mishtan Bhandar", "Suvarna Mahal"],
    bestTime: "October to March",
    travel: "Connected by rail, air, and road. Local tuk-tuks are best for city travel."
  },
  mumbai: {
    name: "Mumbai",
    image: "https://cdn.britannica.com/26/84526-050-45452C37/Gateway-monument-India-entrance-Mumbai-Harbour-coast.jpg",
    about: "Mumbai, the City of Dreams, is the financial capital of India — a fast-paced city that never sleeps.",
    attractions: ["Gateway of India", "Marine Drive", "Juhu Beach", "Elephanta Caves"],
    hotels: ["The Taj Mahal Palace", "Trident Nariman Point", "ITC Grand Central", "The Oberoi"],
    food: ["Leopold Café", "Bademiya", "Britannia & Co.", "Gajalee"],
    bestTime: "November to February",
    travel: "Well-connected via train, flight, and local taxis. Local trains are fastest."
  },
  kerala: {
    name: "Kerala",
    image: "https://keralatourism.travel/images/destinations/headers/alleppey-kerala-tourism-entry-fee-timings-holidays-reviews-header.jpg",
    about: "Kerala, God’s Own Country, is a lush tropical state known for its backwaters, houseboats, and Ayurveda retreats.",
    attractions: ["Alleppey", "Munnar", "Thekkady", "Kochi Fort"],
    hotels: ["The Leela Kovalam", "Lake Palace Alleppey", "Taj Bekal Resort", "Spice Village"],
    food: ["Villa Maya", "Cassia", "Malabar Cafe", "Grand Pavilion"],
    bestTime: "September to March",
    travel: "Kochi and Trivandrum airports connect Kerala. Local boats and taxis are common."
  },
  manali: {
    name: "Manali",
    image: "https://discoverkullumanali.in/wp-content/uploads/2019/10/Tourists-enjoy-snow-at-Rohtang-pass-6.jpg",
    about: "Manali, in Himachal Pradesh, is a scenic hill station surrounded by mountains — a hub for trekking and snow adventures.",
    attractions: ["Solang Valley", "Rohtang Pass", "Hadimba Temple", "Old Manali"],
    hotels: ["Snow Valley Resort", "Hotel Mountain Top", "Apple Country Resort", "Orchard Greens"],
    food: ["Cafe 1947", "Johnson’s Cafe", "The Lazy Dog", "Drifter’s Cafe"],
    bestTime: "December to February for snow; April to June for pleasant weather.",
    travel: "Accessible by Volvo buses or taxis from Delhi. Local cabs and bikes available."
  },
  kolkata: {
    name: "Kolkata",
    image: "https://lp-cms-production.imgix.net/2019-06/80840681.jpg?auto=format,compress&q=72&w=1095&fit=crop&crop=faces,edges",
    about: "Kolkata, the City of Joy, is the cultural capital of India with colonial architecture and deep-rooted traditions.",
    attractions: ["Victoria Memorial", "Howrah Bridge", "Dakshineswar Temple", "Eden Gardens"],
    hotels: ["The Oberoi Grand", "Taj Bengal", "ITC Sonar", "The Park Kolkata"],
    food: ["6 Ballygunge Place", "Oh! Calcutta", "Peter Cat", "Bhojohori Manna"],
    bestTime: "October to February",
    travel: "Well-connected by metro, trams, and taxis. Suburban trains also available."
  },
  ladakh: {
    name: "Ladakh",
    image: "https://imgcld.yatra.com/ytimages/image/upload/v1517480778/AdvNation/ANN_DES95/ann_top_Ladakh_buV00Q.jpg",
    about: "Ladakh is a high-altitude desert offering monasteries, adventure trails, and mesmerizing landscapes.",
    attractions: ["Pangong Lake", "Leh Palace", "Magnetic Hill", "Khardung La Pass"],
    hotels: ["The Grand Dragon", "The Zen Ladakh", "Ladakh Residency", "Hotel Nalanda"],
    food: ["Lamayuru Restaurant", "Bon Appetit", "The Tibetan Kitchen", "Gesmo Restaurant"],
    bestTime: "May to September",
    travel: "Fly into Leh or travel via Manali-Leh Highway (June–Sept)."
  },
  ooty: {
    name: "Ooty",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReeiFXYk9MenWnhMYj3rsbmJ_fNRtl6ggo2A&s",
    about: "Ooty, the Queen of Hill Stations, is nestled in the Nilgiris — known for tea gardens and serene weather.",
    attractions: ["Botanical Garden", "Ooty Lake", "Doddabetta Peak", "Rose Garden"],
    hotels: ["Savoy Ooty", "Fortune Resort Sullivan Court", "Sterling Ooty", "Accord Highland"],
    food: ["Earl’s Secret", "Hyderabad Biryani House", "Willy’s Coffee Pub", "Nahar’s Sidewalk Cafe"],
    bestTime: "March to June & September to November",
    travel: "Reach via Coimbatore airport or toy train from Mettupalayam."
  },
  varanasi: {
    name: "Varanasi",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/manikarnika-ghat-city-hero?qlt=82&ts=1727959374496",
    about: "Varanasi, one of the world’s oldest cities, is India’s spiritual heart known for Ganga Aarti and sacred rituals.",
    attractions: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Sarnath", "Manikarnika Ghat"],
    hotels: ["BrijRama Palace", "Taj Ganges", "Radisson Hotel", "Surya Kaiser Palace"],
    food: ["Kashi Chat Bhandar", "Blue Lassi", "Baati Chokha", "Pizzeria Vaatika Cafe"],
    bestTime: "October to March",
    travel: "Connected by rail and air. Use rickshaws and boats locally."
  },
  rishikesh: {
    name: "Rishikesh",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOQq22qyvQV3yOEo2divldEXf4jVxnGr3wHw&s",
    about: "Rishikesh, the Yoga Capital of the World, offers spirituality, yoga retreats, and river rafting adventures.",
    attractions: ["Lakshman Jhula", "Triveni Ghat", "Beatles Ashram", "Neelkanth Temple"],
    hotels: ["Aloha on the Ganges", "EllBee Ganga View", "Divine Resort", "Ganga Kinare"],
    food: ["Chotiwala", "Bistro Nirvana", "The Sitting Elephant", "Pure Soul Cafe"],
    bestTime: "February to May and September to November",
    travel: "Reach via Haridwar or Dehradun. Auto-rickshaws and local cabs available."
  }
};

const DestinationDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();

  // ✅ Normalize route name (remove hyphens and spaces)
  const normalized = name.replace(/-/g, "").toLowerCase();
  const dest = destinationData[normalized];

  if (!dest) {
    return (
      <div className="destination-page">
        <p className="not-found">❌ Destination not found.</p>
        <Link to="/destinations" className="back-btn">
          ← Back to Destinations
        </Link>
      </div>
    );
  }

  return (
    <div className="destination-page">
      <img src={dest.image} alt={dest.name} className="destination-banner" />
      <div className="destination-info">
        <h2>{dest.name}</h2>
        <p>{dest.about}</p>

        <h3>📍 Top Attractions</h3>
        <ul>{dest.attractions.map((a, i) => <li key={i}>{a}</li>)}</ul>

        <h3>🏨 Recommended Hotels</h3>
        <ul>{dest.hotels.map((h, i) => <li key={i}>{h}</li>)}</ul>

        <h3>🍴 Famous Food Spots</h3>
        <ul>{dest.food.map((f, i) => <li key={i}>{f}</li>)}</ul>

        <h3>🕒 Best Time to Visit</h3>
        <p>{dest.bestTime}</p>

        <h3>🚗 Travel Suggestion</h3>
        <p>{dest.travel}</p>

        <div className="buttons-container">
          <Link to="/destinations" className="back-btn">← Back</Link>
          <button
            className="plan-btn"
            onClick={() => navigate("/smartplanner", { state: { toCity: dest.name } })}
          >
            🧭 Plan Trip
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
