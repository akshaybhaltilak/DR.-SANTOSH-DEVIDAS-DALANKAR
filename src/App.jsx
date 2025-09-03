import React, { useState } from 'react';

const ElectionCampaign = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [selectedImage, setSelectedImage] = useState(null);

  const candidate = {
    name: "DR. SANTOSH DEVIDAS DALANKAR",
    position: "Candidate for JOINT SECRETARY (MOS 2025)",
    slogan: "Fostering Collaboration & Unity with Effective Leadership",
    about: "Dr. Santosh Dalankar has been a valuable asset to our Akola society, consistently demonstrating exceptional leadership, dedication and commitment to our shared goals. His tireless efforts have significantly contributed to the growth and development of Akola as well as Vidarbha Ophthalmic Society.",
    qualifications: [
      "M.S., FLVPEI (Paed. Ophth)",
      "Director: Dalankar Netralaya – Phaco Surgery & Child Eye Care Centre",
      "Medical Director: Dalankar Netralaya, Akola Vidarbha Maharashtra",
      "Life Member of: MOS, VOS, AIOS, DOS, MPSOS, AAO & IMA"
    ],
    leadership: [
      "Treasurer: Vidarbha Ophthalmic Society 25–26",
      "Zonal Member: Maharashtra Ophthalmological Society 23–24",
      "Executive Member: Vidarbha Ophthalmic Society 21–22",
      "Past President: Akola Academy of Ophthalmology 19–21",
      "Organising Chairman: Annual Voscon JALSA 24"
    ],
    experience: [
      "Consultant: Cataract & Refractive SNC Chitrakoot, Mahatma Eye Hospital Nagpur, Dalankar Netralaya Akola",
      "Fellowships: Paed. Ophth LVPEI Hyderabad, Phaco Surgery Mahatma Eye Hospital Nagpur, Medical Retina Shroff Eye Hospital New Delhi",
      "Worked with NGOs: ORBIS International, NAB, Sadguru Sevasangh Trust, SEVA Foundation",
      "Alumni to: IGMC, GMC Nagpur & SNC Chitrakoot"
    ],
    mission: [
      "Foster Collaboration & Unity within the society",
      "Provide Effective Leadership and Guidance",
      "Promote growth and development of ophthalmology in the region",
      "Enhance member engagement and benefits"
    ],
    endorsements: [
      { name: "Akola Academy of Ophthalmology", logo: "👁️" },
      { name: "Vidarbha Ophthalmic Society", logo: "⚕️" },
      { name: "Maharashtra Ophthalmological Society", logo: "🩺" }
    ],
    gallery: [
      
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756908038/WhatsApp_Image_2025-09-03_at_18.48.06_rvh3el.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756908038/WhatsApp_Image_2025-09-03_at_18.37.14_1_vjklkg.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756908039/WhatsApp_Image_2025-09-03_at_18.37.13_tpwvju.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756908038/WhatsApp_Image_2025-09-03_at_18.37.14_fuxfww.jpg"
    ],
    contact: {
      phone: "98501 57992",
      email: "santoshdalankar77@gmail.com",
      address: "Dalankar Netralaya, Sangani Colony, Near Jain Lawns Akola, Vidarbha, Maharashtra"
    }
  };

  const openModal = (image) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const handleShareSupport = () => {
    const message = encodeURIComponent(
      `I support Dr. Santosh Dalankar for JOINT SECRETARY (MOS 2025)! 🗳\n\nFostering Collaboration & Unity with Effective Leadership.\n\nVote during Sept 14th–21st, 2025.\n\n#MOS2025 #SupportDalankar`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <h1 className="text-xl md:text-2xl font-bold text-orange-500">{candidate.name}</h1>
          </div>
          <nav className="flex flex-wrap justify-center gap-1 md:gap-2">
            {['about', 'qualifications', 'leadership', 'experience', 'mission', 'endorsements', 'gallery'].map((tab) => (
              <button
                key={tab}
                className={`px-2 py-1 md:px-4 md:py-2 text-xs md:text-sm rounded-full font-medium capitalize ${activeTab === tab ? 'bg-orange-500 text-white' : 'text-gray-600 hover:text-orange-500'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-50 to-white py-12 md:py-20">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
                For <span className="text-orange-500">JOINT SECRETARY (MOS 2025)</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                {candidate.slogan}
              </p>
              <div className="flex space-x-4">
                {/* <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 md:px-6 md:py-3 rounded-full font-medium transition duration-300 text-sm md:text-base">
                  Support Campaign
                </button>
                <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-4 py-2 md:px-6 md:py-3 rounded-full font-medium transition duration-300 text-sm md:text-base">
                  Learn More
                </button> */}
              </div>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-orange-500 shadow-lg">
              <img 
                src="https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756907411/WhatsApp_Image_2025-09-03_at_18.30.33_ob7mi2.jpg" 
                alt={candidate.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full flex justify-center py-2 bg-orange-500 text-white text-sm">
          <p>🗳 MOS Elections 2025 - Voting Period: Sept 14th to Sept 21st, 2025</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* About Tab */}
        {activeTab === 'about' && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">About Dr. Santosh Dalankar</h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {candidate.about}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                As an Ophthalmologist, Dr. Santosh Devidas Dalankar possesses the expertise, vision and passion required to excel in this critical role. His unwavering commitment to the betterment of Akola and Vidarbha Ophthalmic Society makes him the ideal candidate for the post of Joint Secretary (MOS 2025).
              </p>
            </div>
            
            <div className="mt-12 bg-orange-50 p-8 rounded-lg text-center">
              <h3 className="text-2xl font-semibold text-orange-600 mb-4">We respectfully appeal you to cast your Valuable vote in favour of</h3>
              <p className="text-xl font-bold text-gray-800">{candidate.name}</p>
              <p className="text-lg text-gray-700 mt-2">for</p>
              <p className="text-xl font-bold text-orange-500 mt-2">JOINT SECRETARY (MOS 2025)</p>
            </div>
          </div>
        )}

        {/* Qualifications Tab */}
        {activeTab === 'qualifications' && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Professional Qualifications</h2>
            <div className="grid grid-cols-1 gap-6">
              {candidate.qualifications.map((qualification, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start">
                  <div className="bg-orange-100 p-3 rounded-full mr-4">
                    <span className="text-orange-500 text-xl font-bold">✓</span>
                  </div>
                  <p className="text-gray-700 flex-1">{qualification}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Leadership Tab */}
        {activeTab === 'leadership' && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Professional Leadership</h2>
            <div className="space-y-6">
              {candidate.leadership.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start">
                  <div className="bg-orange-100 p-3 rounded-full mr-4">
                    <span className="text-orange-500 text-xl font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-700 text-lg flex-1">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Professional Experience & Credentials</h2>
            <div className="space-y-6">
              {candidate.experience.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start">
                  <div className="bg-orange-100 p-3 rounded-full mr-4">
                    <span className="text-orange-500 text-xl font-bold">★</span>
                  </div>
                  <p className="text-gray-700 text-lg flex-1">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mission Tab */}
        {activeTab === 'mission' && (
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Vision for MOS 2025</h2>
            <div className="space-y-6">
              {candidate.mission.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start">
                  <div className="bg-orange-100 p-3 rounded-full mr-4">
                    <span className="text-orange-500 text-xl font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-700 text-lg flex-1">{item}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-white p-8 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-semibold text-orange-500 mb-4">Vote For</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-lg font-medium">✅ Excellence</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-lg font-medium">✅ Commitment</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-lg font-medium">✅ Strong Leadership</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-lg font-medium">✅ Persistence</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Endorsements Tab */}
        {activeTab === 'endorsements' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Endorsements</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {candidate.endorsements.map((endorsement, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                  <div className="text-4xl mb-4">{endorsement.logo}</div>
                  <h3 className="text-xl font-semibold text-gray-800">{endorsement.name}</h3>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-white p-8 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-semibold text-orange-500 mb-4">Supported by</h3>
              <p className="text-xl text-gray-800">Akola Academy of Ophthalmology</p>
              <p className="text-lg text-gray-600 mt-2">(LOC MOSCON GOA 25)</p>
            </div>
            
            <div className="mt-8 bg-orange-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-orange-600 mb-4 text-center">Contact Information</h3>
              <div className="space-y-3">
                <p className="text-gray-700 flex items-center justify-center">
                  <span className="mr-2">📞</span> Phone: {candidate.contact.phone}
                </p>
                <p className="text-gray-700 flex items-center justify-center">
                  <span className="mr-2">📧</span> Email: {candidate.contact.email}
                </p>
                <p className="text-gray-700 flex items-center justify-center text-center">
                  <span className="mr-2">📍</span> Address: {candidate.contact.address}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Campaign Gallery</h2>
            <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
              A visual journey of Dr. Santosh Dalankar's professional accomplishments and campaign events.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {candidate.gallery.map((img, index) => (
                <div 
                  key={index} 
                  className="rounded-lg overflow-hidden shadow-md transition-transform duration-300 hover:scale-105 cursor-pointer"
                  onClick={() => openModal(img)}
                >
                  <img 
                    src={img} 
                    alt={`Campaign event ${index + 1}`} 
                    className="w-full h-56 object-cover" 
                  />
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-orange-50 p-8 rounded-lg text-center">
              <h3 className="text-2xl font-semibold text-orange-600 mb-4">A Track Record of Excellence</h3>
              <p className="text-gray-700">
                These images showcase Dr. Dalankar's dedication to ophthalmology and his active participation in the medical community.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <div className="max-w-4xl max-h-full">
            <img 
              src={selectedImage} 
              alt="Enlarged view" 
              className="w-full h-auto max-h-screen object-contain"
            />
          </div>
          <button 
            className="absolute top-4 right-4 text-white text-3xl"
            onClick={closeModal}
          >
            &times;
          </button>
        </div>
      )}

      {/* Call to Action */}
      <section className="bg-orange-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Support Dr. Santosh Dalankar</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Your support can make a difference in advancing ophthalmology and medical society leadership.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-medium transition duration-300">
              Pledge Your Vote
            </button>
            <button className="bg-white border border-orange-500 text-orange-500 hover:bg-orange-50 px-6 py-3 rounded-full font-medium transition duration-300">
              Share Support
            </button>
            <button className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-full font-medium transition duration-300">
              Contact Team
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 text-center md:text-left">
              <h3 className="text-2xl font-bold text-orange-400">Dr. Santosh Dalankar</h3>
              <p className="text-gray-400">For JOINT SECRETARY (MOS 2025)</p>
            </div>
            <div className="flex space-x-4 mb-6 md:mb-0">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition duration-300">
                Terms of Use
              </a>
              <a href={`mailto:${candidate.contact.email}`} className="text-gray-400 hover:text-orange-400 transition duration-300">
                Contact
              </a>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>🗳 Voting Period: September 14th to September 21st, 2025</p>
            <p className="mt-2">Paid for by the Committee to Elect Dr. Santosh Dalankar</p>
            <p className="mt-2">Akola Academy of Ophthalmology (LOC MOSCON GOA 25)</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ElectionCampaign;