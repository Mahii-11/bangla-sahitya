import { useState } from 'react';
import { FeaturesBar } from '../components/FeaturesBar';
import { MainEventSection } from '../components/MainEventSection';
import { BlogSection } from '../components/BlogSection';
import { JoinModal, SaveDateModal, EventDetailsModal, BlogDetailModal } from '../components/Modals';
import HeroSection from '../components/HeroSection';


export default function App() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isSaveDateModalOpen, setIsSaveDateModalOpen] = useState(false);
  const [isEventDetailsModalOpen, setIsEventDetailsModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6F1] text-[#13211C] flex flex-col selection:bg-[#A02D22] selection:text-white font-body-bn antialiased">
      
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <HeroSection
          onEventsClick={() => scrollToSection('events')}
          onAboutClick={() => setIsEventDetailsModalOpen(true)}
        />

        {/* 2. 5-Column Features & Values Bar */}
        <FeaturesBar />

        {/* 3. Main Event Highlight (Washington DC 2027) */}
        <MainEventSection
          onSaveDateClick={() => setIsSaveDateModalOpen(true)}
          onEventDetailsClick={() => setIsEventDetailsModalOpen(true)}
        />

        {/* 4. Blog & Recent Writings Section */}
        <BlogSection
          onPostSelect={(post) => setSelectedPost(post)}
          onViewAllClick={() => scrollToSection('blog')}
        />
      </main>

      

      {/* Interactive Modals */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />

      <SaveDateModal
        isOpen={isSaveDateModalOpen}
        onClose={() => setIsSaveDateModalOpen(false)}
      />

      <EventDetailsModal
        isOpen={isEventDetailsModalOpen}
        onClose={() => setIsEventDetailsModalOpen(false)}
        onJoinClick={() => setIsJoinModalOpen(true)}
      />

      <BlogDetailModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </div>
  );
}