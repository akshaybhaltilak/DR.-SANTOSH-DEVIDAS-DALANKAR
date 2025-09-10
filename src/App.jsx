import React, { useState, useEffect } from 'react';

const ElectionCampaign = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Detect scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const candidate = {
    name: "DR. SANTOSH DEVIDAS DALANKAR",
    position: "Candidate for JOINT SECRETARY (MOS 2025)",
    slogan: "Fostering Collaboration & Unity with Effective Leadership",
    about: "Dr. Santosh Dalankar has been a valuable asset to our Akola society, consistently demonstrating exceptional leadership, dedication and commitment to our shared goals. His tireless efforts have significantly contributed to the growth and development of Akola as well as Vidarbha Ophthalmic Society.",
    qualifications: [
      // Main degrees
      <span><b>MBBS IGMC Nagpur</b></span>,
      <span><b>MS Ophthalmology GMC Nagpur</b></span>,
      <span><b>FLVPEI Paed. Ophth Hyderabad</b></span>,

      // Life Memberships
      <span><b>LIFE MEMBER OF</b><br/>MOS, VOS, AIOS, DOS, MPSOS, AAO & IMA</span>,

      // Consultant roles
      <span><b>CONSULTANT</b><br/>Cataract & Refractive SNC Chitrakoot<br/>Mahatme Eye Hospital Nagpur<br/>Dalankar Netralaya Akola</span>,

      // Fellowships
      <span><b>FELLOWSHIPS</b><br/>Paed. Ophth LVPEI Hyderabad<br/>Phaco Surgery Mahatme Eye Hospital Nagpur<br/>Medical Retina Shroff Eye Hospital New Delhi</span>,

      // NGO work
      <span><b>Worked with NGO’s</b><br/>ORBIS International<br/>NAB, Sadguru Sevasangh Trust, SEVA Foundation</span>,

      // Alumni
      <span><b>ALUMNI to</b><br/>IGMC, GMC Nagpur & SNC Chitrakoot</span>
    ],
    leadership: [
      <span><b>TREASURER:</b> Vidarbha Ophthalmic Society 25–26</span>,
      <span><b>ZONAL MEMBER:</b> Maharashtra Ophthalmological Society 23–24</span>,
      <span><b>EXECUTIVE MEMBER:</b> Vidarbha Ophthalmic Society 21–22</span>,
      <span><b>PAST PRESIDENT:</b> Akola Academy of Ophthalmology 19–21</span>,
      <span><b>ORGANISING CHAIRMAN:</b> Annual Voscon JALSA 24</span>,
      <span><b>MEDICAL DIRECTOR:</b> Dalankar Netralaya Akola Vidharbha Maharashtra</span>
    ],
    experience: [
      <span><b>Lecturer</b> GMC Nagpur 2000-2002</span>,
      <span><b>Consultant</b> Mahatme Eye Hospital Nagpur 2001-2003</span>,
      <span><b>HOD Cataract, Paediatric and Refractive</b> SNC Chitrakoot 2003-2006</span>,
      <span><b>Medical Director</b> Dalankar Netralaya Akola 2006-2025</span>,
      <span><b>Consultant:</b> Cataract & Refractive SNC Chitrakoot, Mahatma Eye Hospital Nagpur, Dalankar Netralaya Akola</span>,
      <span><b>Fellowships:</b> Paed. Ophth LVPEI Hyderabad, Phaco Surgery Mahatma Eye Hospital Nagpur, Medical Retina Shroff Eye Hospital New Delhi</span>,
      <span><b>Worked with NGOs:</b> ORBIS International, NAB, Sadguru Sevasangh Trust, SEVA Foundation</span>,
      <span><b>Alumni to:</b> IGMC, GMC Nagpur & SNC Chitrakoot</span>
    ],
    mission: [
      "Foster Collaboration & Unity within the society",
      "Provide Effective Leadership and Guidance",
      "Promote growth and development of ophthalmology in the region",
      "Enhance member engagement and benefits"
    ],
    endorsements: [
      { name: "Akola Academy of Ophthalmology", logo: "👁️"},
      { name: "Vidarbha Ophthalmic Society", logo: "⚕️" },
      { name: "Maharashtra Ophthalmological Society", logo: "🩺" }
    ],
    gallery: [
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756908038/WhatsApp_Image_2025-09-03_at_18.48.06_rvh3el.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756908038/WhatsApp_Image_2025-09-03_at_18.37.14_1_vjklkg.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756908039/WhatsApp_Image_2025-09-03_at_18.37.13_tpwvju.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756908038/WhatsApp_Image_2025-09-03_at_18.37.14_fuxfww.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061401/WhatsApp_Image_2025-09-04_at_13.26.01_1_oxqzbt.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061402/WhatsApp_Image_2025-09-04_at_13.16.47_1_jvcy1o.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061402/WhatsApp_Image_2025-09-04_at_13.16.48_2_d5a1vs.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061402/WhatsApp_Image_2025-09-04_at_13.26.00_mqfw33.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061402/WhatsApp_Image_2025-09-04_at_13.22.10_xwuqnt.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061402/WhatsApp_Image_2025-09-04_at_13.16.47_oalwym.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061401/WhatsApp_Image_2025-09-04_at_13.16.48_eyyu8n.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061401/WhatsApp_Image_2025-09-04_at_13.26.01_c2u28h.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061400/WhatsApp_Image_2025-09-04_at_13.16.48_1_ll80iv.jpg",
      "https://res.cloudinary.com/dvfa1ub9w/image/upload/v1757061400/WhatsApp_Image_2025-09-04_at_13.26.04_rr7jor.jpg"
    ],
    contact: {
      phone: "98501 57992",
      email: "santoshdalankar77@gmail.com",
      address: "Dalankar Netralaya, Sangani Colony, Near Jain Lawns Akola, Vidarbha, Maharashtra"
    }
  };

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  };

  const handleShareSupport = () => {
    const message = encodeURIComponent(
      `I support Dr. Santosh Dalankar for JOINT SECRETARY (MOS 2025)! 🗳\n\nFostering Collaboration & Unity with Effective Leadership.\n\nVote during Sept 14th–21st, 2025.\n\n#MOS2025 #SupportDalankar`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const handleVotePledge = () => {
    alert("Thank you for pledging your vote! We appreciate your support.");
  };

  const handleContactTeam = () => {
    window.location.href = `mailto:${candidate.contact.email}`;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className={`text-xl md:text-2xl font-bold transition-all duration-300 ${isScrolled ? 'text-orange-500' : 'text-white'}`}>
            {candidate.name}
          </h1>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex flex-wrap justify-center gap-1 md:gap-2">
            {['about', 'qualifications', 'leadership', 'experience', 'mission', 'endorsements', 'gallery'].map((tab) => (
              <button
                key={tab}
                className={`px-2 py-1 md:px-4 md:py-2 text-xs md:text-sm rounded-full font-medium capitalize transition-all duration-300 ${activeTab === tab 
                  ? 'bg-orange-500 text-white' 
                  : isScrolled ? 'text-gray-600 hover:text-orange-500' : 'text-white hover:text-orange-300'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            className={`md:hidden ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="container mx-auto px-4 py-3 flex flex-col space-y-2">
              {['about', 'qualifications', 'leadership', 'experience', 'mission', 'endorsements', 'gallery'].map((tab) => (
                <button
                  key={tab}
                  className={`px-4 py-2 text-sm rounded-full font-medium capitalize ${activeTab === tab 
                    ? 'bg-orange-500 text-white' 
                    : 'text-gray-600 hover:text-orange-500'}`}
                  onClick={() => {
                    setActiveTab(tab);
                    setIsMenuOpen(false);
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-500 to-orange-700 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center relative z-10">
          <div className="md:w-1/2 mb-8 md:mb-0 text-center md:text-left">
            <div className="bg-white bg-opacity-95 p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
                For <span className="text-orange-500">JOINT SECRETARY (MOS 2025)</span>
                
              </h2>
              <p className="text-gray-600 text-lg mb-6 italic">
                "{candidate.slogan}"
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <button 
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-medium transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                  onClick={handleVotePledge}
                >
                  Pledge Your Vote
                </button>
                <button 
                  className="bg-white border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-6 py-3 rounded-full font-medium transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                  onClick={handleShareSupport}
                >
                  Share Support
                </button>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[32rem] md:h-[32rem] rounded-full overflow-hidden border-4 border-white shadow-2xl transform hover:scale-105 transition duration-500">
              <img
                src="https://res.cloudinary.com/dvfa1ub9w/image/upload/v1756911511/WhatsApp_Image_2025-09-03_at_18.53.22_fkdcp9.jpg"
                alt={candidate.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-30"></div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full flex justify-center py-3 bg-orange-800 text-white text-sm font-medium">
          <p>🗳 MOS Elections 2025 - Voting Period: Sept 14th to Sept 21st, 2025</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 md:py-16">
        {/* About Tab */}
        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              About <b>Dr. Santosh Dalankar</b>
            </h2>
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {candidate.about}
              </p>
              <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
                <h3 className="text-xl font-semibold text-orange-700 mb-4">
                  <b>Dear Esteemed MOS Members</b>
                </h3>
                <p className="text-gray-700 mb-4">
                  I humbly request your valuable <b>VOTE</b> for <b>Dr. Santosh Dalankar</b> as <b>JOINT SECRETARY-MOS 25</b>. My passion for <b>MOS's Missions & Vision</b> drives me to seek this leading role.
                </p>
                <div className="grid md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h4 className="text-lg font-semibold text-orange-600 mb-2">
                      <b>My Vision</b>
                    </h4>
                    <ul className="list-disc pl-5 text-gray-700 space-y-1">
                      <li><b>MOS membership Drive</b> to highest record no. of members</li>
                      <li><b>AIOS membership Drive</b> for MOS members</li>
                      <li><b>Professional development opportunities</b></li>
                      <li><b>Community Awareness and outreach</b></li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-orange-600 mb-2">
                      <b>My Mission</b>
                    </h4>
                    <ul className="list-disc pl-5 text-gray-700 space-y-1">
                      <li><b>Empowerment</b> to All members and District societies</li>
                      <li><b>Facilitating Networking and Collaboration</b></li>
                      <li><b>Addressing Concerns and Needs</b></li>
                    </ul>
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-orange-600 mb-2">
                    <b>Why Vote For Me?</b>
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                    {[
                      <b key="track">Proven Track Record</b>,
                      <b key="commitment">Commitment to Excellence</b>,
                      <b key="leadership">Visionary Leadership</b>,
                      <b key="fresh">Fresh Perspective</b>
                    ].map((item, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-lg shadow-sm text-center">
                        <p className="text-sm font-medium text-gray-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-6 text-gray-700 italic">
                  I pledge to work selflessly, listen attentively and lead effectively. I respectfully ask for your <b>VOTE</b>.
                </p>
                <p className="mt-4 font-semibold text-orange-600">
                  <b>LET'S ADVANCE TOGETHER</b>
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-8 rounded-lg text-center text-white shadow-lg">
              <h3 className="text-2xl font-semibold mb-4">
                We respectfully appeal you to cast your <b>Valuable vote</b> in favour of
              </h3>
              <p className="text-xl font-bold">{candidate.name}</p>
              <p className="text-lg mt-2">for</p>
              <p className="text-xl font-bold mt-2"><b>JOINT SECRETARY (MOS 2025)</b></p>
              <p className="text-xl font-bold mt-2"><b>AKOLA ACADEMY OF OPHTHALMOLOGY</b></p>
            </div>
          </div>
        )}

        {/* Qualifications Tab */}
        {activeTab === 'qualifications' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Professional Qualifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {candidate.qualifications.map((qualification, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start transform transition duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="bg-orange-100 p-3 rounded-full mr-4 flex-shrink-0">
                    <span className="text-orange-500 text-xl font-bold">✓</span>
                  </div>
                  <p className="text-gray-700 flex-1 whitespace-pre-line">{qualification}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Leadership Tab */}
        {activeTab === 'leadership' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Professional Leadership</h2>
            <div className="space-y-6">
              {candidate.leadership.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start transform transition duration-300 hover:shadow-lg">
                  <div className="bg-orange-100 p-3 rounded-full mr-4 flex-shrink-0">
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Professional Experience & Credentials</h2>
            <div className="space-y-6">
              {candidate.experience.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start transform transition duration-300 hover:shadow-lg">
                  <div className="bg-orange-100 p-3 rounded-full mr-4 flex-shrink-0">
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Vision for MOS 2025</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {candidate.mission.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md flex items-start transform transition duration-300 hover:shadow-lg">
                  <div className="bg-orange-100 p-3 rounded-full mr-4 flex-shrink-0">
                    <span className="text-orange-500 text-xl font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-700 text-lg flex-1">{item}</p>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-semibold text-orange-500 mb-6">Vote For</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {["Excellence", "Commitment", "Strong Leadership", "Persistence"].map((quality, idx) => (
                  <div key={idx} className="bg-orange-50 p-4 rounded-lg border border-orange-200 transform transition duration-300 hover:scale-105">
                    <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <span className="text-orange-500 text-xl">✅</span>
                    </div>
                    <p className="text-lg font-medium text-gray-800">{quality}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Endorsements Tab */}
        {activeTab === 'endorsements' && (
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Endorsements</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {candidate.endorsements.map((endorsement, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center transform transition duration-300 hover:shadow-lg">
                  <div className="text-4xl mb-4">{endorsement.logo}</div>
                  <h3 className="text-xl font-semibold text-gray-800">{endorsement.name}</h3>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center mb-8">
              <h3 className="text-2xl font-semibold text-orange-500 mb-4">Supported by</h3>
              <p className="text-xl text-gray-800">Akola Academy of Ophthalmology</p>
              <p className="text-lg text-gray-600 mt-2">(LOC MOSCON GOA 25)</p>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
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
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Campaign Gallery</h2>
            <p className="text-gray-600 text-center mb-8 max-w-2xl mx-auto">
              A visual journey of Dr. Santosh Dalankar's professional accomplishments and campaign events.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {candidate.gallery.map((img, index) => (
                <div
                  key={index}
                  className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden shadow-md transition-transform duration-300 hover:scale-105 cursor-pointer group bg-gray-100"
                  onClick={() => openModal(img)}
                >
                  <img
                    src={img}
                    alt={`Campaign event ${index + 1}`}
                    className="w-full h-full object-cover object-center transition duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            <div className="mt-12 bg-orange-50 p-8 rounded-lg text-center border-l-4 border-orange-500">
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
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div className="max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="w-full h-auto max-h-screen object-contain"
            />
          </div>
          <button
            className="absolute top-4 right-4 text-white text-3xl bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70 transition duration-300"
            onClick={closeModal}
          >
            &times;
          </button>
        </div>
      )}

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Support Dr. Santosh Dalankar</h2>
          <p className="text-orange-100 max-w-2xl mx-auto mb-8">
            Your support can make a difference in advancing ophthalmology and medical society leadership.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              className="bg-white hover:bg-gray-100 text-orange-500 px-6 py-3 rounded-full font-medium transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              onClick={handleVotePledge}
            >
              Pledge Your Vote
            </button>
            <button 
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-orange-500 px-6 py-3 rounded-full font-medium transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              onClick={handleShareSupport}
            >
              Share Support
            </button>
            <button 
              className="bg-orange-800 hover:bg-orange-900 text-white px-6 py-3 rounded-full font-medium transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              onClick={handleContactTeam}
            >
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
            <p className="mt-2">Akola Academy of Ophthalmology</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ElectionCampaign;