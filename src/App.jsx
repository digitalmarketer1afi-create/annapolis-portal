import React, { useState } from 'react'; // Fixed: Added useState here


import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Branches from "./components/Branches";
import Agents from "./components/Agents";
import Auction from "./components/Auction";
import Inquiry from "./components/Inquiry";
import Footer from "./components/Footer";
import Products from "./components/Products";


const BRANCH_DATA = [
  {
    id: 1,
    name: 'Head Office Branch',
    address: 'Unit 1508, 15th Floor, Jollibee Plaza, Ortigas Center, Pasig City',
    landmark: 'In front of Jollibee Tower',
    contact: '0917-512-9977'
  },
  {
    id: 2,
    name: 'Meycauayan Branch',
    address: '2nd Floor, Lalcis Bldg., McArthur Hwy, Brgy. Calvario, Meycauayan, Bulacan',
    landmark: 'In front of Liberty Bank',
    contact: '0917-512-9977'
  },
  {
    id: 3,
    name: 'Caloocan Branch',
    address: '2nd Floor, Unit 202, Samson Road, Barangay 75, Caloocan City',
    landmark: 'PSBank, Samson Road',
    contact: '0917-512-9977'
  },
  {
    id: 4,
    name: 'Pasig Branch',
    address: 'Hub A, Building L Unit 223, One Oasis Ortigas, Ortigas Ave Extension, Brgy. Sta Lucia, Pasig City',
    landmark: 'The Oasis Hub A',
    contact: '0917-512-9977'
  },
  {
    id: 5,
    name: 'Antipolo Branch',
    address: '2nd Floor Unit 202, FBM Commercial Complex, ML Quezon St., Brgy. San Roque, Antipolo City',
    landmark: 'In front of Shopwise, FBM Bldg',
    contact: '0917-512-9977'
  },
  {
    id: 6,
    name: 'Parañaque Branch',
    address: '2nd Floor, 126 Doña Soledad Ave., Better Living Subd., Brgy. Don Bosco, Parañaque City',
    landmark: 'Chowking',
    contact: '0917-512-9977'
  },
  {
    id: 7,
    name: 'Dasmariñas Branch',
    address: '2nd Floor Unit 2, Foxglove Bldg., 274 Emilio Aguinaldo Hwy, Sampaloc 1, Dasmariñas, Cavite',
    landmark: 'In front of Isuzu Dasmariñas Pala-Pala',
    contact: '0917-512-9977'
  },
  {
    id: 8,
    name: 'Santa Rosa Laguna Branch',
    address: 'Unit B10, 2nd Floor, Banawe de Sta. Rosa Bldg., Reyes St., Brgy. Balibago, Sta. Rosa, Laguna',
    landmark: 'Front of Monde Nissin Factory',
    contact: '0917-512-9977'
  },
  {
    id: 9,
    name: 'Calamba Branch',
    address: 'Unit 2G, 2nd Floor, Calamba Executive Center Bldg., Brgy. Uno, Calamba, Laguna',
    landmark: 'In front of Saint Rose Transit',
    contact: '0917-512-9977'
  },
  {
    id: 10,
    name: 'Bacoor Branch',
    address: 'Jacinto Bldg., 2nd Floor Stall 13, Molino Road, Brgy. Molino 3, Bacoor City',
    landmark: 'Near University of Perpetual Help Molino Campus',
    contact: '0917-512-9977'
  },
  {
    id: 11,
    name: 'Angono Branch',
    address: '2nd Floor Unit 2K, E.C Valle Commercial Center, M.L Quezon Ave., Brgy. San Isidro, Angono, Rizal',
    landmark: 'Beside SM Angono & Puregold Extra',
    contact: '0917-512-9977'
  }
];


function App() {
  const [view, setView] = useState('home');
  const [inquiryMessage, setInquiryMessage] = useState("");

  const styles = {
    afiBlue: { backgroundColor: '#01008c' },
    afiGreenText: { color: '#00ff01' },
    afiBlueText: { color: '#01008c' },
    afiGreenBg: { backgroundColor: '#00ff01' }
  };

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <Navbar setView={setView} styles={styles} />

      
      
      <main className="flex-grow-1">
        {view === 'home' ? (
          <>
            <Hero setView={setView} styles={styles} />
            <Products styles={styles} />
            
      
            <Branches branches={BRANCH_DATA} styles={styles} />
            <Agents styles={styles} />
            <AboutUs styles={styles} />
            <Inquiry 
                inquiryMessage={inquiryMessage} 
                setInquiryMessage={setInquiryMessage} 
                styles={styles} 
            />
          </>
        ) : (
          <Auction styles={styles} />
        )}
      </main>

      <Footer styles={styles} />
    </div>
  );
}

export default App;