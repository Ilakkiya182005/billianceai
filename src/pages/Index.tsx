import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Menu, X } from "lucide-react";
// import logo from "@/assets/logo.png";
import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import logo1 from "@/assets/logo.png";
import TeamsPage from "./Teams/TeamsPage";

const LogoLink = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e) => {
    e.preventDefault();
    if (location.pathname === "/" || location.pathname === "/index") {
      const el = document.getElementById("hero");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/#hero");
    }
  };

  return (
    <a href="/#hero" onClick={handleClick} className="flex items-center gap-2">
      <img src={logo1} alt="billianceai logo" className="w-8 h-8" />
      <span className="text-xl font-semibold">billianceai</span>
    </a>
  );
};

// Slot Booking Dialog Component
const SlotBookingDialog = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    
    // Open email client with pre-filled data
    const subject = "Slot Booking Request";
    const body = `Hello BillianceAI Team,\n\nI would like to book a slot with the following details:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nPlease let me know about available slots.\n\nBest regards,\n${formData.name}`;
    
    window.location.href = `mailto:sk.tamiladhavan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Close dialog after submission
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur effect */}
      <div 
        className="absolute inset-0 bg-background/60 backdrop-blur-xl"
        onClick={onClose}
      />
      
      {/* Dialog with Glass Effect */}
      <div className="relative bg-card/70 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 max-w-md w-full shadow-2xl">
        {/* Glass effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-3xl backdrop-blur-lg" />
        
        {/* Content */}
        <div className="relative z-10">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors bg-white/10 hover:bg-white/20 rounded-full p-1 backdrop-blur-sm"
          >
            <X size={20} />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <img src={logo1} alt="billianceai logo" className="w-6 h-6" />
              <span className="text-lg font-semibold">billianceai</span>
            </div>
            <h3 className="text-2xl font-bold">Book Your Slot</h3>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-white/20 rounded-lg bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all placeholder:text-muted-foreground"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-white/20 rounded-lg bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all placeholder:text-muted-foreground"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-white/20 rounded-lg bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent transition-all placeholder:text-muted-foreground"
                placeholder="Enter your email address"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1 border-white/20 hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1 font-medium"
                style={{ 
                  background: 'var(--gradient-metallic)', 
                  boxShadow: 'var(--shadow-silver)'
                }}
              >
                Submit Request
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Minds Behind the Mission Component
const MindsBehindMission = () => (
  <section className="min-h-screen flex items-center justify-center bg-background">
    <div className="container mx-auto px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tight">
            THE MINDS
            <br />
            BEHIND THE
            <br />
            <span className="italic bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              MISSION.
            </span>
          </h2>
        </div>
      </div>
    </div>
  </section>
);

// Scroll to Teams function
const scrollToTeams = () => {
  const teamsSection = document.getElementById('teams-section');
  if (teamsSection) {
    teamsSection.scrollIntoView({ behavior: 'smooth' });
  }
};

const Index = () => {
  const [isAnnually, setIsAnnually] = useState(false);
  const [proPrice, setProPrice] = useState(15);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVisible, setCursorVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    if (isAnimating) {
      const targetPrice = isAnnually ? 150 : 15;
      const startPrice = isAnnually ? 15 : 150;
      const duration = 600;
      const steps = 30;
      const stepDuration = duration / steps;
      const priceIncrement = (targetPrice - startPrice) / steps;
      
      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const newPrice = Math.round(startPrice + (priceIncrement * steps * easedProgress));
        setProPrice(newPrice);
        
        if (currentStep >= steps) {
          clearInterval(interval);
          setIsAnimating(false);
        }
      }, stepDuration);
      
      return () => clearInterval(interval);
    }
  }, [isAnnually, isAnimating]);

  const handleToggle = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnnually(!isAnnually);
    }, 50);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setCursorVisible(true);
    const handleMouseLeave = () => setCursorVisible(false);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Handle Team link click
  const handleTeamClick = (e) => {
    e.preventDefault();
    scrollToTeams();
    setMobileMenuOpen(false); // Close mobile menu if open
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Slot Booking Dialog */}
      <SlotBookingDialog 
        isOpen={isDialogOpen} 
        onClose={() => setIsDialogOpen(false)} 
      />
      
      {/* Custom Cursor Follower */}
      <div
        className={`fixed pointer-events-none z-50 transition-opacity duration-300 ${
          cursorVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          left: mousePosition.x - 10,
          top: mousePosition.y - 10,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="w-5 h-5 bg-gradient-to-r from-primary to-accent rounded-full animate-pulse shadow-lg"></div>
      </div>
      
      {/* Secondary Cursor Ring */}
      <div
        className={`fixed pointer-events-none z-40 transition-all duration-500 ease-out ${
          cursorVisible ? 'opacity-30 scale-100' : 'opacity-0 scale-50'
        }`}
        style={{
          left: mousePosition.x - 20,
          top: mousePosition.y - 20,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="w-10 h-10 border-2 border-primary rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-background/80 border-b border-border/40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <LogoLink />
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <a 
                href="#teams" 
                onClick={handleTeamClick}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                Team
              </a>
              <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
              <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Company</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-border/40">
              <div className="flex flex-col gap-4 pt-4">
                <a 
                  href="#teams" 
                  onClick={handleTeamClick}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  Team
                </a>
                <a 
                  href="#pricing" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Pricing
                </a>
                <a 
                  href="#about" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Company
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Centered Vertically and Horizontally */}
      <section id="hero" className="min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 backdrop-blur-sm border border-border/50 mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-medium text-muted-foreground">Introducing billianceai</span>
            </div>
          
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-[0.95] tracking-tight text-center">
              <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                And for those not just browsing, welcome home!
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              You've seen software that works. But have you felt software that fits?
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Button
                size="lg"
                className="text-base px-8 h-12 rounded-full font-medium"
                style={{ background: 'var(--gradient-metallic)', boxShadow: 'var(--shadow-silver)' }}
                onClick={() => setIsDialogOpen(true)}
              >
                get slot
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Minds Behind the Mission Section */}
      <MindsBehindMission />
      
      {/* Teams Section with ID for scrolling */}
      <div id="teams-section">
        <TeamsPage />
      </div>
    </div>
  );
};

export default Index;