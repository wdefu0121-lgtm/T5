import {
  Bluetooth,
  Wifi,
  Zap,
  Mountain,
  Image as ImageIcon,
  Target,
  PartyPopper,
  Hexagon,
  Home,
  PlayCircle,
  User,
  X,
  Activity,
  Flame,
  Timer,
  Infinity as InfinityIcon,
  Play,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  MapPin,
  Clock,
  Heart,
  Gauge,
  Pause,
  Maximize,
  BluetoothOff,
  WifiOff,
  Search,
  MessageSquare,
  Settings as SettingsIcon,
  LayoutGrid,
  History,
  Dumbbell,
  Award,
  Headphones,
  Bell,
  BarChart2,
  Calendar as CalendarIcon,
  Volume2,
  VolumeX,
  Music,
  Mic2,
  Speaker,
  Monitor,
  Sun,
  Globe,
  Info,
  HelpCircle,
  Mail,
  Phone,
  Ruler,
  Cake,
  XCircle,
  Camera,
  Upload,
  UserCircle,
  Scale,
  Smartphone,
  Braces,
  Crown,
  Ticket,
  VenusAndMars,
  Lock,
  ArrowLeft,
  KeyRound,
  Eye,
  EyeOff,
  Star,
  Plus,
  Trash2,
  Signal,
  Shield,
  RefreshCcw,
  Keyboard,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState("free");
  const [timeIndex, setTimeIndex] = useState(0);
  const [activeScreen, setActiveScreen] = useState<
    "selection" | "workout" | "free_run" | "profile" | "settings"
  >("selection");
  const [workoutDuration, setWorkoutDuration] = useState(0);
  const [username, setUsername] = useState("Sarah Miller");
  const [profilePhoto, setProfilePhoto] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop");
  const [gender, setGender] = useState("Female");
  const [birthdate, setBirthdate] = useState("June 12, 1996");
  const [height, setHeight] = useState("168 cm");
  const [weight, setWeight] = useState("54.5 kg");
  const [activeTab, setActiveTab] = useState("Home");

  const featuredCourses = [
    {
      id: 1,
      title: "High Intensity Interval Sprints",
      level: "ADVANCED",
      levelColor: "bg-rose-500",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
      duration: "18 hr · 24 Workouts"
    },
    {
      id: 2,
      title: "High Intensity Interval Sprints",
      level: "INTERMEDIATE",
      levelColor: "bg-amber-500",
      image: "https://images.unsplash.com/photo-1541534741688-6078c65b5a33?q=80&w=1000&auto=format&fit=crop",
      duration: "18 hr · 24 Workouts"
    },
    {
      id: 3,
      title: "High Intensity Interval Sprints",
      level: "BEGINNERS",
      levelColor: "bg-emerald-500",
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=1000&auto=format&fit=crop",
      duration: "18 hr · 24 Workouts"
    },
    {
      id: 4,
      title: "High Intensity Interval Sprints",
      level: "INTERMEDIATE",
      levelColor: "bg-amber-500",
      image: "https://images.unsplash.com/photo-1486218119243-13883505764c?q=80&w=1000&auto=format&fit=crop",
      duration: "18 hr · 24 Workouts"
    }
  ];

  const times = [10, 20, 30, 40, 60];

  const modes = [
    { id: "free", label: "自在跑", icon: InfinityIcon },
    { id: "endurance", label: "耐力跑", icon: Activity },
    { id: "interval", label: "间歇跑", icon: Timer },
    { id: "fatBurn", label: "燃脂跑", icon: Flame },
  ];

  const handleStartWorkout = () => {
    setIsModalOpen(false);
    if (selectedMode === "free") {
      setActiveScreen("free_run");
    } else {
      setWorkoutDuration(times[timeIndex]);
      setActiveScreen("workout");
    }
  };

  if (activeScreen === "workout") {
    return (
      <WorkoutScreen
        duration={workoutDuration}
        onBack={() => setActiveScreen("selection")}
      />
    );
  }

  if (activeScreen === "free_run") {
    return <FreeRunScreen onBack={() => setActiveScreen("selection")} />;
  }

  if (activeScreen === "profile") {
    return (
      <ProfileScreen 
        username={username}
        profilePhoto={profilePhoto}
        gender={gender}
        birthdate={birthdate}
        height={height}
        weight={weight}
        onNavigate={(screen) => setActiveScreen(screen)} 
      />
    );
  }

  if (activeScreen === "settings") {
    return (
      <SettingsScreen 
        username={username}
        profilePhoto={profilePhoto}
        gender={gender}
        birthdate={birthdate}
        height={height}
        weight={weight}
        onUsernameUpdate={setUsername}
        onPhotoUpdate={setProfilePhoto}
        onGenderUpdate={setGender}
        onBirthdateUpdate={setBirthdate}
        onHeightUpdate={setHeight}
        onWeightUpdate={setWeight}
        onBack={() => setActiveScreen("profile")} 
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#000000] text-zinc-100 flex flex-col font-sans select-none overflow-hidden relative">
      {/* Top Status Bar */}
      <header className="fixed top-0 left-0 w-full px-10 py-6 flex justify-between items-center z-30 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <h1 className="text-3xl font-extrabold tracking-tight text-white drop-shadow-md">
            Good Morning, Alex
          </h1>
          <span className="text-zinc-500 text-sm font-medium mt-1">
            来一场酣畅淋漓的运动吧 🏃
          </span>
        </div>
        
        <div className="flex items-center gap-6 pointer-events-auto">
          <BluetoothOff className="w-6 h-6 text-zinc-500 cursor-pointer hover:text-white transition-colors" />
          <WifiOff className="w-6 h-6 text-zinc-500 cursor-pointer hover:text-white transition-colors" />
          <div className="w-px h-6 bg-zinc-800"></div>
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop"
              alt="Profile"
              className="w-10 h-10 rounded-full border border-zinc-800 object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="text-lg font-bold text-white">09:20</span>
          </div>
          <button 
            onClick={() => setActiveScreen("settings")}
            className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-sm font-bold text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all flex items-center gap-2"
          >
            Settings
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-10 pt-28 pb-32 overflow-y-auto scrollbar-hide">
        {activeTab === "Home" ? (
          <>
            {/* Top Grid Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
              {/* Left Column: Stats and Streak */}
              <div className="lg:col-span-3 flex flex-col gap-6">
                {/* Weekly Activity Card */}
                <div className="bg-[#111111] border border-zinc-800/50 rounded-[2.5rem] p-8 flex flex-col h-full shadow-2xl">
                  <div className="flex justify-between items-center mb-10">
                    <h3 className="text-xl font-bold text-white tracking-tight">Weekly Activity</h3>
                    <span className="text-zinc-500 text-sm font-medium">3/24 -3/30</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-y-10">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest">Total Distance</span>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-blue-500" />
                        </div>
                        <span className="text-2xl font-extrabold text-white">23.05</span>
                        <span className="text-zinc-400 font-bold mb-1 text-sm">km</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest">Calories</span>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                          <Flame className="w-4 h-4 text-amber-500" />
                        </div>
                        <span className="text-2xl font-extrabold text-white">1,842</span>
                        <span className="text-zinc-400 font-bold mb-1 text-sm">kcal</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest">Duration</span>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                          <Timer className="w-4 h-4 text-emerald-500" />
                        </div>
                        <span className="text-2xl font-extrabold text-white">4.6</span>
                        <span className="text-zinc-400 font-bold mb-1 text-sm">h</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest">Sessions</span>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-rose-500/10 flex items-center justify-center">
                          <Dumbbell className="w-4 h-4 text-rose-500" />
                        </div>
                        <span className="text-2xl font-extrabold text-white">5</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Streak Card */}
                <div className="bg-[#111111] border border-zinc-800/50 rounded-[2.5rem] p-8 mt-auto shadow-2xl">
                  <p className="text-zinc-300 text-sm leading-relaxed mb-6 font-medium">
                    You have checked in for 3 consecutive days this week. Don't let your winning streak be interrupted~
                  </p>
                  
                  <div className="flex justify-between items-center gap-2">
                    {[
                      { day: 'M', active: true },
                      { day: 'T', active: true },
                      { day: 'W', active: true },
                      { day: 'T', active: true },
                      { day: 'F', active: false },
                      { day: 'S', active: false },
                      { day: 'S', active: false },
                    ].map((item, idx) => (
                      <div 
                        key={idx} 
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all relative ${
                          item.active 
                            ? 'bg-[#5B52FF] text-white shadow-[0_4px_12px_rgba(91,82,255,0.4)]' 
                            : 'bg-zinc-900 text-zinc-600 border border-zinc-800'
                        }`}
                      >
                        {item.day}
                        {item.active && (
                          <div className="absolute -bottom-1 w-3 h-3 bg-[#5B52FF] rounded-full flex items-center justify-center border-2 border-[#111111] scale-75 pt-[1px]">
                             <span className="text-[6px]">✓</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Middle: Carousel Image */}
              <div className="lg:col-span-6 relative rounded-[2.5rem] overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)] h-full min-h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1541534741688-6078c65b5a33?q=80&w=2000&auto=format&fit=crop"
                  alt="Mountain Run"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[20s]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"></div>
                
                {/* Carousel Dots */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-white/40"></div>
                  <div className="w-2 h-2 rounded-full bg-white/40"></div>
                  <div className="w-2 h-2 rounded-full bg-white/40"></div>
                  <div className="w-8 h-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]"></div>
                </div>
              </div>

              {/* Right: Scaling Heights Card */}
              <div className="lg:col-span-3 h-full">
                <div className="bg-[#111111] border border-zinc-800/50 rounded-[2.5rem] overflow-hidden flex flex-col h-full shadow-2xl relative min-h-[400px]">
                  <div className="absolute inset-0 z-0">
                    <img 
                      src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop" 
                      className="w-full h-full object-cover opacity-30 grayscale"
                      alt="Mountain Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#111111]/90 to-[#111111]"></div>
                  </div>

                  <div className="relative z-10 p-10 flex flex-col h-full">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-800/80 backdrop-blur-md flex items-center justify-center mb-8 border border-white/5">
                      <Mountain className="w-8 h-8 text-white" />
                    </div>
                    
                    <h2 className="text-3xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                      Scaling Heights
                    </h2>
                    
                    <div className="mt-4 mb-4">
                      <h4 className="text-2xl font-bold text-white mb-2 leading-snug">
                        Already climbed 7 days, total ascent 1,200 m
                      </h4>
                      <p className="text-zinc-500 text-sm font-medium">
                        相当于征服了xx个珠穆朗玛峰
                      </p>
                    </div>

                    <div className="mt-auto pt-10">
                      <button 
                        onClick={() => {
                          setActiveTab("Workout");
                        }}
                        className="w-full py-5 bg-white text-black rounded-full font-black text-sm tracking-[0.2em] flex items-center justify-center gap-4 hover:bg-zinc-200 active:scale-[0.98] transition-all"
                      >
                        START WORKOUT <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section: Courses */}
            <section className="mt-16">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-black text-white tracking-tight">专题课程</h2>
                <span className="text-zinc-500 font-medium text-sm mt-1">Expert-led training programs</span>
              </div>

              <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide -mx-2 px-2">
                {featuredCourses.map((course) => (
                  <div 
                    key={course.id}
                    className="min-w-[420px] h-[260px] rounded-[2.5rem] overflow-hidden relative group cursor-pointer shadow-xl flex-shrink-0"
                  >
                    <img 
                      src={course.image} 
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      alt={course.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                    
                    <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col gap-3">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-sm ${course.levelColor}`}></div>
                        <span className="text-xs font-black tracking-widest text-zinc-100 uppercase">{course.level}</span>
                      </div>
                      <h3 className="text-2xl font-black text-white leading-tight break-words group-hover:text-zinc-200 transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-zinc-400 text-sm font-bold tracking-wide">
                        {course.duration}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : activeTab === "Workout" ? (
          <div className="flex flex-col items-center justify-center min-h-[70vh]">
            <h1 className="text-5xl font-black tracking-tight mb-16 text-white">
              Choose Your Run
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full h-[60vh] min-h-[500px]">
              {/* Card 1: Quick Start */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 group text-left h-full transition-transform duration-300 hover:scale-[1.02] active:scale-95 shadow-2xl border border-white/5"
              >
                <img
                  src="https://images.unsplash.com/photo-1530143311094-34d807799e8f?q=80&w=2000&auto=format&fit=crop"
                  alt="Quick Start"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                <div className="absolute bottom-0 left-0 w-full p-10 flex flex-col gap-6">
                  <div className="bg-white/10 backdrop-blur-xl w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 shadow-lg">
                    <Zap className="w-8 h-8 text-white fill-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black mb-3 text-white tracking-tight">Quick Start</h2>
                    <p className="text-zinc-400 text-sm font-medium leading-relaxed max-w-[90%]">
                      Begin your workout immediately with default settings.
                    </p>
                  </div>
                </div>
              </button>

              {/* Card 2: Hill Climb */}
              <button className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 group text-left h-full transition-transform duration-300 hover:scale-[1.02] active:scale-95 shadow-2xl border border-white/5">
                <img
                  src="https://images.unsplash.com/photo-1486218119243-13883505764c?q=80&w=2000&auto=format&fit=crop"
                  alt="Running Uphill"
                  className="absolute inset-0 w-full h-full object-cover object-bottom opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                <div className="absolute bottom-0 left-0 w-full p-10 flex flex-col gap-6">
                  <div className="bg-white/10 backdrop-blur-xl w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 shadow-lg">
                    <Mountain className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black mb-3 text-white tracking-tight">Hill Climb</h2>
                    <p className="text-zinc-400 text-sm font-medium leading-relaxed max-w-[90%]">
                      Master the slopes. Conquer virtual trails and build endurance.
                    </p>
                  </div>
                </div>
              </button>

              {/* Card 3: Scenic Run */}
              <button className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 group text-left h-full transition-transform duration-300 hover:scale-[1.02] active:scale-95 shadow-2xl border border-white/5">
                <img
                  src="https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2000&auto=format&fit=crop"
                  alt="Forest Path"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                <div className="absolute bottom-0 left-0 w-full p-10 flex flex-col gap-6">
                  <div className="bg-white/10 backdrop-blur-xl w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 shadow-lg">
                    <ImageIcon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black mb-3 text-white tracking-tight">Scenic Run</h2>
                    <p className="text-zinc-400 text-sm font-medium leading-relaxed max-w-[90%]">
                      Explore global destinations through breathtaking visuals.
                    </p>
                  </div>
                </div>
              </button>

              {/* Right Column: Stacked Cards */}
              <div className="flex flex-col gap-6 h-full">
                {/* Goal Run */}
                <button className="flex-1 relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#5B52FF] via-[#4F46E5] to-[#3730A3] group text-left transition-transform duration-300 hover:scale-[1.02] active:scale-95 shadow-2xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent opacity-60"></div>
                  <div className="relative h-full p-10 flex flex-col justify-end gap-6">
                    <div className="mb-auto">
                      <Target className="w-10 h-10 text-white" strokeWidth={2} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black mb-2 text-white tracking-tight">Goal Run</h2>
                      <p className="text-white/70 text-sm font-medium leading-relaxed">
                        Set your specific targets for distance or calories.
                      </p>
                    </div>
                  </div>
                </button>

                {/* Entertainment */}
                <button className="flex-1 relative overflow-hidden rounded-[2.5rem] bg-[#1a1a24] group text-left border border-white/5 transition-transform duration-300 hover:scale-[1.02] active:scale-95 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50"></div>
                  <div className="relative h-full p-10 flex flex-col justify-end gap-6">
                    <div className="mb-auto">
                      <PartyPopper className="w-10 h-10 text-zinc-400" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black mb-2 text-white tracking-tight">Entertainment</h2>
                      <p className="text-zinc-500 text-sm font-medium leading-relaxed">
                        Stream your favorites. Watch YouTube, Disney+, and more.
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center min-h-[60vh] text-zinc-600 font-bold text-xl uppercase tracking-widest italic opacity-20">
            Coming Soon: {activeTab}
          </div>
        )}
      </main>

      {/* Quick Start Settings Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />

            <div className="relative w-full max-w-[900px] flex flex-col items-end z-10">
              {/* Floating close button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="mb-4 -mr-2 z-50 p-2.5 bg-[#1C1D24] text-zinc-400 hover:text-white transition-colors rounded-full focus:outline-none hover:bg-[#2A2B32]"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>

              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-[#1C1D24] w-full rounded-[20px] p-8 md:p-14 shadow-2xl flex flex-col border border-white/5"
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-10">
                  <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center border border-white/5 shadow-inner">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-white">
                      Quick Start
                    </h2>
                    <p className="text-[#80808a] text-sm mt-0.5">
                      Configure your session goals
                    </p>
                  </div>
                </div>

                {/* Grid Selection */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                  {modes.map((mode) => {
                    const isSelected = selectedMode === mode.id;
                    const Icon = mode.icon;
                    return (
                      <button
                        key={mode.id}
                        onClick={() => setSelectedMode(mode.id)}
                        className={`group flex flex-col items-center justify-center gap-4 py-8 px-4 rounded-xl transition-all duration-300 focus:outline-none ${
                          isSelected
                            ? "bg-[#292B34] border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.2)] text-white"
                            : "bg-[#24252D] border border-transparent text-[#80808a] hover:bg-[#2A2B32] hover:text-zinc-300"
                        }`}
                      >
                        <Icon
                          className={`w-8 h-8 ${isSelected ? "text-white" : "text-[#80808a] transition-colors group-hover:text-zinc-400"}`}
                          strokeWidth={1.5}
                        />
                        <span className="text-xs font-semibold tracking-wider uppercase">
                          {mode.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Target Value Display */}
                <div
                  className={`flex flex-col items-center mb-8 transition-opacity duration-300 ${selectedMode === "free" ? "opacity-20 pointer-events-none" : "opacity-100"}`}
                >
                  <span className="text-[#80808a] text-[11px] font-semibold tracking-widest mb-1 uppercase">
                    Duration
                  </span>
                  <div className="flex items-baseline justify-center">
                    <span className="text-[5rem] md:text-[5.5rem] leading-none font-bold tracking-tight text-white drop-shadow-md">
                      {selectedMode === "free" ? "--" : times[timeIndex]}
                    </span>
                    <span className="text-2xl font-bold text-white ml-2 tracking-wide drop-shadow-md">
                      min
                    </span>
                  </div>
                </div>

                {/* Custom Slider */}
                <div
                  className={`relative mt-2 mb-8 px-4 transition-opacity duration-300 ${selectedMode === "free" ? "opacity-20 pointer-events-none" : "opacity-100"}`}
                >
                  <input
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={timeIndex}
                    onChange={(e) => setTimeIndex(parseInt(e.target.value))}
                    className="w-full h-1.5 rounded-full appearance-none cursor-pointer outline-none bg-[#2A2A35]
                                 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-[#6B68FA] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-125
                                 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:bg-[#6B68FA] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-none"
                    style={{
                      backgroundImage: `linear-gradient(to right, #6B68FA ${(timeIndex / 4) * 100}%, transparent ${(timeIndex / 4) * 100}%)`,
                      backgroundRepeat: "no-repeat",
                    }}
                    disabled={selectedMode === "free"}
                  />

                  <div className="flex justify-between text-[#80808a] text-[11px] font-medium mt-4 pointer-events-none">
                    <span className="w-10 text-left">10min</span>
                    <span className="w-10 text-center">20min</span>
                    <span className="w-10 text-center">30min</span>
                    <span className="w-10 text-center">40min</span>
                    <span className="w-10 text-right">60min</span>
                  </div>
                </div>

                {/* Start Action */}
                <div className="flex justify-center mt-2">
                  <button
                    onClick={handleStartWorkout}
                    className="bg-white text-black font-extrabold text-[15px] tracking-[0.1em] py-4 w-full max-w-[320px] rounded-full hover:bg-zinc-200 active:scale-95 transition-transform duration-300 focus:outline-none shadow-lg flex items-center justify-center gap-3"
                  >
                    <Play className="w-5 h-5 fill-black" />
                    <span>START WORKOUT</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <footer className="fixed bottom-0 left-0 w-full px-12 py-6 z-40 bg-black/80 backdrop-blur-3xl border-t border-zinc-800/50 flex justify-center items-center">
        <nav className="flex items-center gap-32">
          <button 
            onClick={() => {
              setActiveScreen("selection");
              setActiveTab("Home");
            }}
            className={`flex flex-col items-center gap-2 transition-all group ${activeTab === "Home" && activeScreen === "selection" ? "text-white" : "text-zinc-600 hover:text-zinc-400"}`}
          >
            <div className={`p-1 rounded-xl transition-all ${activeTab === "Home" && activeScreen === "selection" ? "bg-white/10" : ""}`}>
              <Home className={`w-8 h-8 ${activeTab === "Home" && activeScreen === "selection" ? "fill-white" : ""}`} strokeWidth={activeTab === "Home" && activeScreen === "selection" ? 2 : 1.5} />
            </div>
            <span className="text-xs font-black tracking-[0.15em] uppercase">Home</span>
          </button>

          <button 
            onClick={() => {
              setActiveScreen("selection");
              setActiveTab("Courses");
            }}
            className={`flex flex-col items-center gap-2 transition-all group ${activeTab === "Courses" && activeScreen === "selection" ? "text-white" : "text-zinc-600 hover:text-zinc-400"}`}
          >
            <div className={`p-1 rounded-xl transition-all ${activeTab === "Courses" && activeScreen === "selection" ? "bg-white/10" : ""}`}>
              <PlayCircle className={`w-8 h-8 ${activeTab === "Courses" && activeScreen === "selection" ? "fill-white" : ""}`} strokeWidth={activeTab === "Courses" && activeScreen === "selection" ? 2 : 1.5} />
            </div>
            <span className="text-xs font-black tracking-[0.15em] uppercase">Courses</span>
          </button>

          <button 
            onClick={() => {
              setActiveScreen("selection");
              setActiveTab("Workout");
            }}
            className={`flex flex-col items-center gap-2 transition-all group ${activeTab === "Workout" && activeScreen === "selection" ? "text-white" : "text-zinc-600 hover:text-zinc-400"}`}
          >
            <div className={`p-1 rounded-xl transition-all ${activeTab === "Workout" && activeScreen === "selection" ? "bg-white/10" : ""}`}>
              <Zap className={`w-8 h-8 ${activeTab === "Workout" && activeScreen === "selection" ? "fill-white" : "fill-zinc-600 group-hover:fill-zinc-400"}`} strokeWidth={activeTab === "Workout" && activeScreen === "selection" ? 2 : 1.5} />
            </div>
            <span className="text-xs font-black tracking-[0.15em] uppercase">Workout</span>
          </button>

          <button 
            onClick={() => setActiveScreen("profile")}
            className={`flex flex-col items-center gap-2 transition-all group ${activeScreen === "profile" ? "text-white" : "text-zinc-600 hover:text-zinc-400"}`}
          >
            <div className={`p-1 rounded-xl transition-all ${activeScreen === "profile" ? "bg-white/10" : ""}`}>
              <User className={`w-8 h-8 ${activeScreen === "profile" ? "fill-white" : ""}`} strokeWidth={activeScreen === "profile" ? 2 : 1.5} />
            </div>
            <span className="text-xs font-black tracking-[0.15em] uppercase">Profile</span>
          </button>
        </nav>
      </footer>
    </div>
  );
}

function WorkoutScreen({
  duration,
  onBack,
}: {
  duration: number;
  onBack: () => void;
}) {
  const leftValues = [35, 30, 25, 20, 15, 10, 5, 0, -3];
  const rightValues = [18, 16, 14, 12, 10, 8, 6, 4, 2];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full flex flex-col bg-gradient-to-br from-[#0c1a13] via-[#09090b] to-[#0a1510] overflow-hidden select-none relative font-sans"
    >
      {/* Texture overlay for that gritty dark green feel */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      ></div>

      {/* Top Status Bar replicate*/}
      <header className="w-full p-6 flex justify-end items-center gap-6 text-zinc-400 shrink-0 z-20">
        <Bluetooth className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
        <Wifi className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
        <div className="w-px h-5 bg-zinc-700/50 mx-2"></div>
        <img
          src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
          alt="User Avatar"
          className="w-8 h-8 rounded-full cursor-pointer border border-zinc-700 hover:border-zinc-500 transition-colors"
          referrerPolicy="no-referrer"
        />
        <span className="text-sm font-medium tracking-wide">09:20</span>
      </header>

      {/* Top Data Bar */}
      <div className="bg-[#1C1D24]/90 backdrop-blur-xl rounded-[20px] p-4 md:px-10 mx-auto w-full max-w-[92%] flex justify-between items-center border border-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mt-2 z-10">
        {/* 坡度 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Mountain className="w-[14px] h-[14px]" />
            <span>坡度</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0
            </span>
            <span className="text-xs text-[#80808a] font-medium">%</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 距离 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <MapPin className="w-[14px] h-[14px]" />
            <span>距离</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0.00
            </span>
            <span className="text-xs text-[#80808a] font-medium">km</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 时间 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Clock className="w-[14px] h-[14px]" />
            <span>时间</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              00:00
            </span>
            <span className="text-[#80808a] text-[10px] ml-0.5">▼</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 心率 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Heart className="w-[14px] h-[14px]" />
            <span>心率</span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight text-white">
                0
              </span>
              <span className="text-xs text-[#80808a] font-medium">bpm</span>
            </div>
            {/* Simulated HR zones graphic */}
            <div className="flex gap-1 items-center h-4 ml-2">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              <div className="w-4 h-1.5 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.4)]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
            </div>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 卡路里 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Flame className="w-[14px] h-[14px]" />
            <span>卡路里</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0
            </span>
            <span className="text-xs text-[#80808a] font-medium">kcal</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 垂直爬升 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <TrendingUp className="w-[14px] h-[14px]" />
            <span>垂直爬升</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0
            </span>
            <span className="text-xs text-[#80808a] font-medium">m</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 速度 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Gauge className="w-[14px] h-[14px]" />
            <span>速度</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0.0
            </span>
            <span className="text-xs text-[#80808a] font-medium">km/h</span>
          </div>
        </div>
      </div>

      {/* Main Dashboard Area */}
      <div className="flex-1 flex justify-between items-center w-full px-8 pb-24 relative z-10">
        {/* Left Column (Incline) */}
        <div className="flex flex-col gap-2.5 justify-center h-full">
          {leftValues.map((v) => (
            <button
              key={`l-${v}`}
              className="w-[72px] py-2.5 rounded-full border border-white/5 bg-[#131419]/90 text-zinc-400 text-xl font-medium hover:text-white hover:bg-white/10 hover:border-white/20 transition-all font-mono drop-shadow-lg"
            >
              {v}
            </button>
          ))}
        </div>

        <button className="absolute left-36 p-2 rounded-full hover:bg-white/5 transition-colors focus:outline-none">
          <ChevronLeft className="w-6 h-6 text-zinc-600" />
        </button>

        {/* Center Donut Hub */}
        <div className="relative w-[480px] h-[480px] flex items-center justify-center">
          {/* Outline Circle */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle
              cx="240"
              cy="240"
              r="190"
              stroke="#16171d"
              strokeWidth="45"
              fill="none"
            />
            {/* Progress Circle - entirely empty based on the start position in the design, 
                  but we'll leave the stroke Dash array set up to be controlled if needed. */}
            <circle
              cx="240"
              cy="240"
              r="190"
              stroke="#4ade80"
              strokeWidth="45"
              fill="none"
              strokeDasharray="1194"
              strokeDashoffset="1194"
              strokeLinecap="round"
            />
          </svg>

          <div className="flex flex-col items-center z-10 -mt-2">
            <span
              className="text-[60px] text-white leading-none mb-3 tracking-wider drop-shadow-md pb-1"
              style={{ fontFamily: 'Impact, "Arial Black", sans-serif' }}
            >
              00:00:00
            </span>
            <span className="text-[11px] text-[#80808a] font-bold tracking-wide mb-6">
              Total Time
            </span>
            <span className="text-[12px] font-bold text-white bg-[#1A1A21] border border-white/5 px-5 py-2.5 rounded-full drop-shadow-md">
              Goal: {duration} min
            </span>
          </div>

          {/* The capsule thumb dot positioned perfectly atop the track (center is at 240, r is 190. 240-190 = 50px from top) */}
          <div className="absolute top-[50px] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[68px] h-[42px] bg-[#4ade80] rounded-full shadow-[0_0_25px_rgba(74,222,128,0.4)]"></div>
        </div>

        <button className="absolute right-36 p-2 rounded-full hover:bg-white/5 transition-colors focus:outline-none">
          <ChevronRight className="w-6 h-6 text-zinc-600" />
        </button>

        {/* Right Column (Speed) */}
        <div className="flex flex-col gap-2.5 justify-center h-full">
          {rightValues.map((v) => (
            <button
              key={`r-${v}`}
              className="w-[72px] py-2.5 rounded-full border border-white/5 bg-[#131419]/90 text-zinc-400 text-xl font-medium hover:text-white hover:bg-white/10 hover:border-white/20 transition-all font-mono drop-shadow-lg"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-6 w-full flex justify-center items-center px-10 z-20">
        <button
          onClick={onBack}
          className="bg-[#1C1D24] border border-white/5 text-zinc-300 rounded-xl py-3 px-8 flex items-center gap-3 hover:bg-[#2A2B32] hover:text-white transition-all focus:outline-none shadow-lg"
        >
          <Pause className="w-4 h-4 fill-current flex-shrink-0" />
          <span className="text-[13px] font-bold tracking-widest uppercase">
            Pause
          </span>
        </button>

        <div className="absolute right-10 flex gap-4">
          <button className="p-3 bg-[#1C1D24] text-[#80808a] hover:text-white border border-white/5 rounded-xl hover:bg-[#2A2B32] transition-colors shadow-lg">
            <SettingsIcon className="w-5 h-5" />
          </button>
          <button className="p-3 bg-[#1C1D24] text-[#80808a] hover:text-white border border-white/5 rounded-xl hover:bg-[#2A2B32] transition-colors shadow-lg">
            <Maximize className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function FreeRunScreen({ onBack }: { onBack: () => void }) {
  const leftValues = [35, 30, 25, 20, 15, 10, 5, 0, -3];
  const rightValues = [18, 16, 14, 12, 10, 8, 6, 4, 2];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full flex flex-col bg-[#0a0a0c] overflow-hidden select-none relative font-sans"
    >
      {/* Top Status Bar */}
      <header className="w-full p-6 flex justify-end items-center gap-6 text-zinc-400 shrink-0 z-20">
        <Bluetooth className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
        <Wifi className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
        <div className="w-px h-5 bg-zinc-700/50 mx-2"></div>
        <img
          src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
          alt="User Avatar"
          className="w-8 h-8 rounded-full cursor-pointer border border-zinc-700 hover:border-zinc-500 transition-colors"
          referrerPolicy="no-referrer"
        />
        <span className="text-sm font-medium tracking-wide">09:20</span>
      </header>

      {/* Top Data Bar */}
      <div className="bg-[#1C1D24]/90 backdrop-blur-xl rounded-[20px] p-4 md:px-10 mx-auto w-full max-w-[92%] flex justify-between items-center border border-white/5 shadow-[0_8px_30px_rgba(0,0,0,0.5)] mt-2 z-10">
        {/* 坡度 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Mountain className="w-[14px] h-[14px]" />
            <span>坡度</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0
            </span>
            <span className="text-xs text-[#80808a] font-medium">%</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 距离 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <MapPin className="w-[14px] h-[14px]" />
            <span>距离</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0.00
            </span>
            <span className="text-xs text-[#80808a] font-medium">km</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 时间 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Clock className="w-[14px] h-[14px]" />
            <span>时间</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              00:00
            </span>
            <span className="text-[#80808a] text-[10px] ml-0.5"></span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 心率 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Heart className="w-[14px] h-[14px]" />
            <span>心率</span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight text-white">
                0
              </span>
              <span className="text-xs text-[#80808a] font-medium">bpm</span>
            </div>
            {/* Simulated HR zones graphic */}
            <div className="flex gap-1 items-center h-4 ml-2">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-600"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              <div className="w-4 h-1.5 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.4)]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
            </div>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 卡路里 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Flame className="w-[14px] h-[14px]" />
            <span>卡路里</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              10.0
            </span>
            <span className="text-xs text-[#80808a] font-medium">kcal</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 垂直爬升 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <TrendingUp className="w-[14px] h-[14px]" />
            <span>垂直爬升</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0
            </span>
            <span className="text-xs text-[#80808a] font-medium">m</span>
          </div>
        </div>
        <div className="w-px h-10 bg-white/5"></div>

        {/* 速度 */}
        <div className="flex flex-col items-start gap-0.5">
          <div className="flex items-center gap-1.5 text-[#80808a] text-[11px] font-semibold tracking-widest">
            <Gauge className="w-[14px] h-[14px]" />
            <span>速度</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-bold tracking-tight text-white">
              0.0
            </span>
            <span className="text-xs text-[#80808a] font-medium">km/h</span>
          </div>
        </div>
      </div>

      {/* Main Dashboard Area */}
      <div className="flex-1 flex justify-between items-center w-full px-8 pb-24 relative z-10">
        {/* Left Column (Incline) */}
        <div className="flex flex-col gap-2.5 justify-center h-full">
          {leftValues.map((v) => (
            <button
              key={`l-${v}`}
              className="w-[72px] py-2.5 rounded-full border border-white/5 bg-[#131419]/90 text-zinc-400 text-xl font-medium hover:text-white hover:bg-white/10 hover:border-white/20 transition-all font-mono drop-shadow-lg"
            >
              {v}
            </button>
          ))}
        </div>

        {/* Central Track UI */}
        <div className="relative flex-1 flex flex-col items-center justify-center -mt-8 mx-6">
          <div
            className="relative w-full max-w-[800px]"
            style={{ aspectRatio: "78/34" }}
          >
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 780 340"
              className="absolute inset-0 z-0"
            >
              {/* Concentric Empty Tracks */}
              <rect
                x="0"
                y="0"
                width="780"
                height="340"
                rx="170"
                fill="none"
                stroke="#2a125a"
                strokeWidth="6"
                opacity="0.4"
              />
              <rect
                x="15"
                y="15"
                width="750"
                height="310"
                rx="155"
                fill="none"
                stroke="#2a125a"
                strokeWidth="6"
                opacity="0.6"
              />
              <rect
                x="30"
                y="30"
                width="720"
                height="280"
                rx="140"
                fill="none"
                stroke="#371871"
                strokeWidth="6"
                opacity="0.8"
              />
              <rect
                x="45"
                y="45"
                width="690"
                height="250"
                rx="125"
                fill="none"
                stroke="#371871"
                strokeWidth="6"
                opacity="1"
              />

              <rect
                x="60"
                y="60"
                width="660"
                height="220"
                rx="110"
                fill="none"
                stroke="#250958"
                strokeWidth="12"
                opacity="0.5"
              />

              {/* Baseline for Progress Track */}
              <rect
                x="75"
                y="75"
                width="630"
                height="190"
                rx="95"
                fill="none"
                stroke="#371871"
                strokeWidth="12"
              />

              {/* Glowing Progress Fill (Total Length = 1477. 56% = 827.) */}
              <path
                d="M 390 75 L 610 75 A 95 95 0 0 1 610 265 L 170 265 A 95 95 0 0 1 170 75 L 390 75 Z"
                fill="none"
                stroke="#a855f7"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="827 1477"
                strokeDashoffset="0"
                className="drop-shadow-[0_0_12px_rgba(168,85,247,0.8)]"
              />
            </svg>

            {/* Data in the center of the track */}
            <div
              className="absolute inset-0 flex flex-row items-center justify-center gap-16 sm:gap-32 mb-4 z-10"
              style={{ pointerEvents: "none" }}
            >
              <div className="flex flex-col items-center">
                <span className="text-zinc-300 text-xs font-semibold tracking-widest mb-1.5 uppercase drop-shadow-md">
                  LAP TIME
                </span>
                <span className="text-white text-5xl font-bold tracking-tight drop-shadow-lg">
                  6:55
                </span>
              </div>

              <div className="relative w-[110px] h-[110px] flex flex-col items-center justify-center mt-2">
                <svg
                  viewBox="0 0 110 110"
                  className="absolute inset-0 transform -rotate-90"
                >
                  <circle
                    cx="55"
                    cy="55"
                    r="48"
                    stroke="#1f2937"
                    strokeWidth="8"
                    fill="none"
                  />
                  {/* 56% of circumference 301 is roughly 169 */}
                  <circle
                    cx="55"
                    cy="55"
                    r="48"
                    stroke="#3b82f6"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="169 302"
                    strokeDashoffset="0"
                    className="drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                  />
                </svg>
                <span className="text-zinc-200 text-[10px] font-semibold tracking-widest mt-1.5 z-10">
                  LAP 1
                </span>
                <span className="text-white text-2xl font-bold -mt-0.5 tracking-wide z-10">
                  56%
                </span>
              </div>
            </div>

            {/* 400M TRACK text */}
            <div className="absolute bottom-[30%] left-1/2 -translate-x-1/2 text-zinc-300 text-[11px] font-semibold tracking-[0.25em] z-10">
              400M TRACK
            </div>

            {/* Runner indicator dot (Precisely at path distance 827: x=301.33, y=265 -> 38.63%, 77.94%) */}
            <div
              className="absolute w-[28px] h-[28px] bg-[#2d3748] border-[1.5px] border-[#a855f7] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.6)] z-20"
              style={{
                top: "77.94%",
                left: "38.63%",
                transform: "translate(-50%, -50%)",
              }}
            >
              <User
                className="w-[14px] h-[14px] text-orange-400 opacity-90 fill-current"
                strokeWidth={1.5}
              />
            </div>
          </div>
        </div>

        {/* Right Column (Speed) */}
        <div className="flex flex-col gap-2.5 justify-center h-full">
          {rightValues.map((v) => (
            <button
              key={`r-${v}`}
              className="w-[72px] py-2.5 rounded-full border border-white/5 bg-[#131419]/90 text-zinc-400 text-xl font-medium hover:text-white hover:bg-white/10 hover:border-white/20 transition-all font-mono drop-shadow-lg"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-6 w-full flex justify-center items-center px-10 z-20">
        <button
          onClick={onBack}
          className="bg-[#1C1D24] border border-white/5 text-zinc-300 rounded-xl py-3 px-8 flex items-center gap-3 hover:bg-[#2A2B32] hover:text-white transition-all focus:outline-none shadow-lg"
        >
          <Pause className="w-4 h-4 fill-current flex-shrink-0" />
          <span className="text-[13px] font-bold tracking-widest uppercase">
            Pause
          </span>
        </button>

        <div className="absolute right-10 flex gap-4">
          <button className="p-3 bg-[#1C1D24] text-[#80808a] hover:text-white border border-white/5 rounded-xl hover:bg-[#2A2B32] transition-colors shadow-lg">
            <SettingsIcon className="w-5 h-5" />
          </button>
          <button className="p-3 bg-[#1C1D24] text-[#80808a] hover:text-white border border-white/5 rounded-xl hover:bg-[#2A2B32] transition-colors shadow-lg">
            <Maximize className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ProfileOverview() {
  return (
    <motion.div 
      key="overview"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-[1050px] mx-auto pt-6 px-12"
    >
      {/* Secondary Header in Profile View */}
      <header className="flex justify-end items-center gap-8 text-zinc-400 mb-10 pb-4">
        <Bluetooth className="w-[18px] h-[18px] cursor-pointer hover:text-white transition-colors" />
        <Wifi className="w-[18px] h-[18px] cursor-pointer hover:text-white transition-colors" />
        <div className="w-px h-5 bg-zinc-700/50 -mx-2"></div>
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=64&auto=format&fit=crop"
          alt="User Avatar"
          className="w-8 h-8 rounded-full border border-zinc-700"
          referrerPolicy="no-referrer"
        />
        <span className="text-sm font-medium tracking-wide -ml-2">
          09:20
        </span>
      </header>

      {/* Pro Banner */}
      <div className="bg-[#18181b] border border-white/5 rounded-3xl p-6 px-8 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-6">
          <div className="w-[52px] h-[52px] rounded-2xl bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
            <Award className="w-[26px] h-[26px] text-yellow-500" />
          </div>
          <div>
            <h2 className="text-white font-bold text-[17px] tracking-wide mb-1.5 uppercase">
              UNLOCK ELITE TRAINING
            </h2>
            <p className="text-zinc-500 text-[13px] w-[90%] leading-relaxed">
              Get full access to live coaching, real-time biomechanics
              feedback, and exclusive global running routes.
            </p>
          </div>
        </div>
        <button className="flex items-center gap-2.5 border border-white/20 rounded-full px-6 py-2.5 text-[11px] font-bold tracking-widest text-white hover:bg-white/10 transition-colors whitespace-nowrap uppercase focus:outline-none">
          JOIN NOW <Play className="w-[10px] h-[10px] fill-current" />
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 mt-12 mb-10 pb-10 border-b border-white/5 gap-4">
        <div>
          <div className="text-zinc-500 text-[12px] font-medium tracking-wide mb-3">
            Total Distance
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-bold text-white tracking-tight">
              142.8
            </span>
            <span className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
              KM
            </span>
          </div>
        </div>
        <div>
          <div className="text-zinc-500 text-[12px] font-medium tracking-wide mb-3">
            Total Time
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-bold text-white tracking-tight">
              24h 15m
            </span>
          </div>
        </div>
        <div>
          <div className="text-zinc-500 text-[12px] font-medium tracking-wide mb-3">
            Calories
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-bold text-white tracking-tight">
              12.4k
            </span>
            <span className="text-[11px] text-zinc-400 font-bold uppercase tracking-wider">
              KCAL
            </span>
          </div>
        </div>
        <div>
          <div className="text-zinc-500 text-[12px] font-medium tracking-wide mb-3">
            Workouts
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-bold text-white tracking-tight">
              18
            </span>
          </div>
        </div>
      </div>

      {/* Monthly Activity Block */}
      <div className="flex gap-8 mb-8">
        <div className="flex-1 bg-[#141416] border border-white/5 rounded-[32px] p-8 flex flex-col shadow-lg">
          <div className="flex justify-between flex-row items-center mb-10">
            <div>
              <h3 className="text-white font-bold text-lg tracking-wide">
                Monthly Activity Record
              </h3>
              <div className="text-zinc-500 text-[13px] mt-2 font-medium">
                March 2026
              </div>
            </div>
            <div className="flex gap-3">
              <button className="w-[30px] h-[30px] rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors focus:outline-none">
                <ChevronLeft className="w-4 h-4 text-zinc-400 -ml-0.5" />
              </button>
              <button className="w-[30px] h-[30px] rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors focus:outline-none">
                <ChevronRight className="w-4 h-4 text-zinc-400 ml-0.5" />
              </button>
            </div>
          </div>

          <div className="flex gap-12">
            {/* Calendar */}
            <div className="flex-[1.2]">
              <div className="grid grid-cols-7 text-center mb-6">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (d) => (
                    <div
                      key={d}
                      className="text-zinc-500 text-[12px] font-medium"
                    >
                      {d}
                    </div>
                  ),
                )}
              </div>
              <div className="grid grid-cols-7 gap-y-6 gap-x-2 text-center place-items-center">
                {/* Calendar Days */}
                {Array.from({ length: 31 }).map((_, i) => {
                  const day = i + 1;
                  if (day === 1) {
                    return (
                      <div
                        key="empty1"
                        className="w-[34px] h-[34px] flex items-center justify-center"
                      ></div>
                    );
                  }
                  // Remove active logic for the 20th
                  const isActive = [
                    2, 4, 6, 8, 12, 13, 14, 16,
                  ].includes(day); 
                  const isSelected = day === 17;
                  return (
                    <button
                      key={day}
                      className={`w-[36px] h-[36px] flex flex-col items-center justify-center rounded-full text-[13px] font-bold transition-all relative outline-none focus:outline-none ${
                        isSelected
                          ? "bg-transparent border-[1.5px] border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                          : isActive
                            ? "bg-[#5b52ff] text-white shadow-[0_4px_15px_rgba(91,82,255,0.4)]"
                            : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      {String(day).padStart(2, "0")}
                      {isSelected && (
                        <div className="absolute -bottom-[12px] w-1 h-1 bg-white rounded-full"></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="w-px bg-white/5 opacity-50 mt-10"></div>

            {/* Day Details */}
            <div className="flex-[0.8] flex flex-col pl-4 mt-6">
              <h4 className="text-white text-[22px] font-bold mb-1 tracking-wide">
                March 17, 2026
              </h4>
              <div className="text-zinc-400 text-[13px] font-medium flex items-center gap-2 mb-8">
                <Dumbbell className="w-4 h-4 text-zinc-300" /> 2 Workouts
              </div>

              <div className="space-y-4">
                {/* DURATION */}
                <div className="bg-[#18181b] border border-white/5 rounded-[20px] p-5.5 px-6 flex justify-between items-center h-[88px] shadow-sm">
                  <div className="flex flex-col justify-center gap-1.5 h-full">
                    <div className="text-zinc-500 text-[10px] tracking-[0.1em] uppercase font-bold">
                      Duration
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-white text-[28px] font-bold tracking-tight leading-none">
                        48
                      </span>
                      <span className="text-zinc-400 text-[12px] font-medium ml-0.5">
                        min
                      </span>
                    </div>
                  </div>
                  <div className="w-[34px] h-[34px] rounded-xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner">
                    <Timer
                      className="w-4 h-4 text-zinc-400"
                      strokeWidth={2.5}
                    />
                  </div>
                </div>
                {/* CALORIES */}
                <div className="bg-[#18181b] border border-white/5 rounded-[20px] p-5.5 px-6 flex justify-between items-center h-[88px] shadow-sm">
                  <div className="flex flex-col justify-center gap-1.5 h-full">
                    <div className="text-zinc-500 text-[10px] tracking-[0.1em] uppercase font-bold">
                      Calories
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-white text-[28px] font-bold tracking-tight leading-none">
                        400
                      </span>
                      <span className="text-zinc-400 text-[12px] font-medium ml-0.5">
                        kcal
                      </span>
                    </div>
                  </div>
                  <div className="w-[34px] h-[34px] rounded-xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner">
                    <Flame
                      className="w-4 h-4 text-zinc-400"
                      strokeWidth={2.5}
                    />
                  </div>
                </div>
                {/* AVG PACE */}
                <div className="bg-[#18181b] border border-white/5 rounded-[20px] p-5.5 px-6 flex justify-between items-center h-[88px] shadow-sm">
                  <div className="flex flex-col justify-center gap-1.5 h-full">
                    <div className="text-zinc-500 text-[10px] tracking-[0.1em] uppercase font-bold">
                      Avg Pace
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-white text-[28px] font-bold tracking-tight leading-none">
                        5'40"
                      </span>
                    </div>
                  </div>
                  <div className="w-[34px] h-[34px] rounded-xl bg-white/5 flex items-center justify-center border border-white/5 shadow-inner">
                    <Gauge
                      className="w-4 h-4 text-zinc-400"
                      strokeWidth={2.5}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Activity Trend Header & Chart */}
      <div className="w-full bg-[#141416] border border-white/5 rounded-[32px] p-8 mb-10 overflow-hidden shadow-lg">
        <h3 className="text-white font-bold text-lg tracking-wide">
          Monthly Activity Trend
        </h3>
        <div className="text-zinc-500 text-[13px] mt-2 mb-10 font-medium">
          Daily workout duration
        </div>

        <div className="relative w-full h-[200px] flex pb-6">
          <div className="flex flex-col justify-between h-full pr-4 text-[11px] text-zinc-500 font-medium pb-1.5">
            <span>60min</span>
            <span>45min</span>
            <span>30min</span>
            <span>15min</span>
            <span>0min</span>
          </div>

          <div className="relative flex-1">
            {/* Y-Axis Grid lines */}
            <div className="absolute top-0 w-full border-b border-white/[0.03]"></div>
            <div className="absolute top-[25%] w-full border-b border-white/[0.03]"></div>
            <div className="absolute top-[50%] w-full border-b border-white/[0.03]"></div>
            <div className="absolute top-[75%] w-full border-b border-white/[0.03]"></div>
            <div className="absolute bottom-0 w-full border-b border-white/10"></div>

            {/* Continuous Beziere curve mimicking actual activity bursts */}
            <svg
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
              viewBox="0 0 1000 100"
            >
              <path
                d="M 20 85 C 100 20, 150 70, 250 85 S 380 90, 480 30 S 650 15, 800 50 S 950 85, 980 82"
                fill="none"
                stroke="#7b61ff"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
              />
            </svg>

            {/* X-axis labels */}
            <div className="absolute -bottom-[30px] w-full flex justify-between text-[11px] text-zinc-500 font-medium px-2">
              <span>Mar 01</span>
              <span>Mar 08</span>
              <span>Mar 15</span>
              <span>Mar 22</span>
              <span>Mar 31</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface HistoryRecord {
  id: string;
  type: 'free' | 'goal' | 'course' | 'scenic' | 'hill' | 'bodyweight';
  title: string;
  duration?: number;
  distance?: string;
  calories?: number;
  img?: string;
}

function HistoryRecordCard({ record }: { record: HistoryRecord; key?: string | number }) {
  const isCourseType = ['course', 'scenic', 'bodyweight'].includes(record.type);

  const IconType = {
    free: InfinityIcon,
    goal: Target,
    hill: Mountain,
    course: PlayCircle,
    scenic: ImageIcon,
    bodyweight: Activity,
  }[record.type];

  const typeLabels = {
    free: '自由训练',
    goal: '目标跑',
    course: '课程',
    scenic: '实景',
    hill: '爬坡',
    bodyweight: '徒手训练'
  };

  if (isCourseType) {
    return (
      <div className="bg-[#18181b] border border-white/5 rounded-2xl p-3 flex gap-4 items-center hover:bg-[#1e1e24] transition-colors cursor-pointer group shadow-sm">
        <div className="w-[144px] h-[81px] shrink-0 rounded-xl overflow-hidden relative">
          <img src={record.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
          <div className="absolute top-1.5 left-1.5 flex gap-1 items-center bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded-md border border-white/10">
             <IconType className="w-2.5 h-2.5 text-white" />
             <span className="text-[9px] font-bold text-white uppercase tracking-wider">{typeLabels[record.type]}</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-hidden py-1">
          <h4 className="text-white font-bold text-[15px] mb-2 tracking-wide truncate">{record.title}</h4>
          <div className="flex gap-4 text-zinc-400 text-[11px] font-semibold mt-auto">
            {record.duration && <span className="flex items-center gap-1.5"><Timer className="w-3 h-3 text-zinc-500" /> {record.duration} min</span>}
            {record.distance && <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-zinc-500" /> {record.distance} km</span>}
            {record.calories && <span className="flex items-center gap-1.5"><Flame className="w-3 h-3 text-zinc-500" /> {record.calories} kcal</span>}
          </div>
        </div>
        
        <ChevronRight className="w-[18px] h-[18px] text-zinc-600 group-hover:text-white transition-colors shrink-0 mr-3" />
      </div>
    );
  }

  return (
    <div className="bg-[#18181b] border border-white/5 rounded-2xl p-4.5 px-5 flex gap-5 items-center hover:bg-[#1e1e24] transition-colors cursor-pointer group shadow-sm">
      <div className="w-[52px] h-[52px] rounded-[14px] bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0">
        <IconType className="w-[22px] h-[22px] text-indigo-400 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" strokeWidth={2} />
      </div>
      
      <div className="flex-1 overflow-hidden">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest">{typeLabels[record.type]}</span>
        </div>
        <h4 className="text-white font-bold text-[15px] mb-2 tracking-wide truncate">{record.title}</h4>
        <div className="flex gap-4 text-zinc-400 text-[11px] font-semibold">
          {record.duration && <span className="flex items-center gap-1.5"><Timer className="w-3 h-3 text-zinc-500" /> {record.duration} min</span>}
          {record.distance && <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-zinc-500" /> {record.distance} km</span>}
          {record.calories && <span className="flex items-center gap-1.5"><Flame className="w-3 h-3 text-zinc-500" /> {record.calories} kcal</span>}
        </div>
      </div>
      
      <ChevronRight className="w-[18px] h-[18px] text-zinc-600 group-hover:text-white transition-colors shrink-0" />
    </div>
  )
}

function CalendarGrid({ viewMode, currentDate, selectedDate, onSelectDate }: any) {
  const getDates = () => {
    const dates = [];
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    if (viewMode === 'month') {
      const firstDayOfMonth = new Date(year, month, 1);
      const startDayOfWeek = firstDayOfMonth.getDay() || 7; 
      const startDate = new Date(year, month, 1 - (startDayOfWeek - 1));
      
      for (let i = 0; i < 42; i++) {
         dates.push(new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000));
      }
    } else {
      const dayOfWeek = currentDate.getDay() || 7;
      const startDate = new Date(currentDate.getTime() - (dayOfWeek - 1) * 24 * 60 * 60 * 1000);
      for (let i = 0; i < 7; i++) {
         dates.push(new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000));
      }
    }
    return dates;
  };

  const dates = getDates();
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const getMockDateStrOffset = (offset: number) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  };

  const trainedDates = [0, -3, -5, -6, -7, -11, -13, -15, -17].map(getMockDateStrOffset);
  
  const isTrained = (d: Date) => {
    const dateStr = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    return trainedDates.includes(dateStr);
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 mb-4 place-items-center">
        {weekDays.map(d => <span key={d} className="text-zinc-500 text-[11px] font-extrabold uppercase tracking-widest">{d}</span>)}
      </div>
      <div className={`grid grid-cols-7 gap-y-4 place-items-center`}>
        {dates.map((d: Date, idx) => {
          const isSelected = d.toDateString() === selectedDate.toDateString();
          const isCurrentMonth = d.getMonth() === currentDate.getMonth();
          const trained = isTrained(d);
          const actualToday = new Date();
          const isToday = d.toDateString() === actualToday.toDateString();
          const isFuture = d.getTime() > actualToday.getTime();

          return (
            <button 
              key={idx}
              onClick={() => onSelectDate(d)}
              className={`relative w-10 h-10 rounded-full flex flex-col justify-center items-center text-[13px] font-bold transition-all focus:outline-none z-10
                ${isSelected ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.4)] scale-110' : 
                  !isCurrentMonth && viewMode === 'month' ? 'text-zinc-700' : 'text-zinc-300 hover:bg-white/10'
                }
              `}
            >
              <span className={`z-10 ${isSelected ? 'text-black' : isToday && !isSelected ? 'text-indigo-400' : ''}`}>{d.getDate()}</span>
              
              {trained && !isFuture && (
                <div className={`w-1 h-1 rounded-full absolute bottom-1.5 ${isSelected ? 'bg-black' : 'bg-[#5b52ff] shadow-[0_0_8px_rgba(91,82,255,0.8)]'}`} />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ProfileHistory() {
  const actualToday = new Date();
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  const [currentDate, setCurrentDate] = useState(new Date()); 
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickerViewDate, setPickerViewDate] = useState(new Date());

  const isNotToday = selectedDate.toDateString() !== actualToday.toDateString() || 
                     currentDate.getMonth() !== actualToday.getMonth() || 
                     currentDate.getFullYear() !== actualToday.getFullYear();

  const changeDate = (dir: number) => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + dir);
    } else {
      newDate.setDate(newDate.getDate() + dir * 7);
    }
    setCurrentDate(newDate);
  };

  const getMockDateStr = (offset: number) => {
    const d = new Date(actualToday);
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  };

  const getMockRecords = (date: Date): HistoryRecord[] => {
    const dateStr = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
    
    if (dateStr === getMockDateStr(0)) {
      return [
        { id: '1', type: 'free', title: 'Morning Free Run', duration: 45, distance: '6.2', calories: 420 },
        { id: '2', type: 'course', title: 'HIIT Fat Burn Masterclass', duration: 30, calories: 350, img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&fit=crop' },
        { id: '3', type: 'scenic', title: 'Swiss Alps Trail', distance: '12.5', duration: 75, calories: 890, img: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=600&fit=crop' },
        { id: '4', type: 'bodyweight', title: 'Core Strength Level 2', duration: 20, calories: 150, img: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=600&fit=crop' }
      ];
    }
    if (dateStr === getMockDateStr(-3)) {
      return [
        { id: '5', type: 'goal', title: '10K Pace Goal', duration: 55, distance: '10.0', calories: 680 },
        { id: '6', type: 'hill', title: 'Endurance Climb', duration: 60, distance: '8.4', calories: 750 }
      ];
    }
    const previousTrainedDates = [-17, -15, -13, -11, -7, -6, -5].map(getMockDateStr);
    if (previousTrainedDates.includes(dateStr)) {
      return [
        { id: dateStr, type: 'free', title: 'Evening Free Run', duration: 30, distance: '4.0', calories: 280 }
      ];
    }
    return [];
  };

  const records = getMockRecords(selectedDate);

  return (
    <motion.div 
      key="history"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-[1050px] mx-auto pt-10 px-12 flex flex-col min-h-full"
    >
      <header className="flex justify-between items-center mb-8">
        <h2 className="text-[26px] font-bold tracking-tight text-white">Training History</h2>
        
        {/* Toggle week/month */}
        <div className="flex bg-[#18181b] p-1.5 rounded-xl border border-white/5 shadow-inner">
           <button onClick={() => setViewMode('week')} className={`px-5 py-2.5 text-[12px] font-bold rounded-lg transition-all focus:outline-none ${viewMode==='week' ? 'bg-[#2A2B32] text-white shadow-md' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>WEEK</button>
           <button onClick={() => setViewMode('month')} className={`px-5 py-2.5 text-[12px] font-bold rounded-lg transition-all focus:outline-none ${viewMode==='month' ? 'bg-[#2A2B32] text-white shadow-md' : 'text-zinc-500 hover:text-white hover:bg-white/5'}`}>MONTH</button>
        </div>
      </header>

      {/* Calendar Area */}
      <div className="bg-[#141416] border border-white/5 rounded-[28px] p-8 px-10 mb-10 shadow-lg">
        {/* Month/Year selector row */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3 flex-wrap relative">
              <button 
                onClick={() => {
                  setPickerViewDate(new Date(selectedDate));
                  setShowDatePicker(!showDatePicker);
                }}
                className="flex items-center gap-2.5 bg-[#18181b] hover:bg-[#222226] border border-white/10 px-4 py-2.5 rounded-xl text-[16px] font-bold text-white tracking-wide transition-colors focus:outline-none"
              >
                <CalendarIcon className="w-4 h-4 text-indigo-400" />
                {selectedDate.getFullYear()}年 {selectedDate.getMonth() + 1}月 {selectedDate.getDate()}日
                <ChevronDown className={`w-4 h-4 text-zinc-500 opacity-80 transition-transform ${showDatePicker ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showDatePicker && (
                  <>
                    <div className="fixed inset-0 z-30" onClick={() => setShowDatePicker(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute top-[52px] left-0 z-40 bg-[#1e1e24] border border-white/10 rounded-2xl p-4 shadow-2xl select-none w-[280px]"
                    >
                      {/* Mini Calendar Header */}
                      <div className="flex justify-between items-center mb-4">
                        <button 
                          onClick={() => setPickerViewDate(new Date(pickerViewDate.getFullYear(), pickerViewDate.getMonth() - 1, 1))}
                          className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                        >
                          <ChevronLeft className="w-4 h-4"/>
                        </button>
                        <span className="text-[14px] font-bold text-white tracking-wider">
                          {pickerViewDate.getFullYear()}年 {pickerViewDate.getMonth() + 1}月
                        </span>
                        <button 
                          onClick={() => setPickerViewDate(new Date(pickerViewDate.getFullYear(), pickerViewDate.getMonth() + 1, 1))}
                          className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                        >
                          <ChevronRight className="w-4 h-4"/>
                        </button>
                      </div>
                      
                      {/* Mini Calendar Grid */}
                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {['日', '一', '二', '三', '四', '五', '六'].map(day => (
                          <div key={day} className="text-[10px] font-bold text-zinc-500">{day}</div>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: new Date(pickerViewDate.getFullYear(), pickerViewDate.getMonth(), 1).getDay() }).map((_, i) => (
                          <div key={`empty-${i}`} className="w-full aspect-square" />
                        ))}
                        {Array.from({ length: new Date(pickerViewDate.getFullYear(), pickerViewDate.getMonth() + 1, 0).getDate() }).map((_, i) => {
                          const date = i + 1;
                          const isSelected = selectedDate.getFullYear() === pickerViewDate.getFullYear() && 
                                             selectedDate.getMonth() === pickerViewDate.getMonth() && 
                                             selectedDate.getDate() === date;
                          const isToday = actualToday.getFullYear() === pickerViewDate.getFullYear() && 
                                          actualToday.getMonth() === pickerViewDate.getMonth() && 
                                          actualToday.getDate() === date;

                          return (
                            <button
                              key={date}
                              onClick={() => {
                                const newSelection = new Date(pickerViewDate.getFullYear(), pickerViewDate.getMonth(), date);
                                setCurrentDate(newSelection);
                                setSelectedDate(newSelection);
                                setShowDatePicker(false);
                                setViewMode('week');
                              }}
                              className={`w-full aspect-square rounded-full flex items-center justify-center text-[12px] font-medium transition-colors focus:outline-none 
                                ${isSelected ? 'bg-indigo-500 text-white shadow-md' : 
                                  isToday ? 'border border-indigo-500/50 text-indigo-400' : 
                                  'text-zinc-300 hover:bg-white/10 hover:text-white'}`}
                            >
                              {date}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            
            <AnimatePresence>
              {isNotToday && (
                <motion.button 
                  initial={{ opacity: 0, scale: 0.8, x: -10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: -10 }}
                  onClick={() => {
                    const today = new Date();
                    setCurrentDate(today);
                    setSelectedDate(today);
                    setViewMode('week');
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[11px] font-extrabold uppercase tracking-widest hover:bg-indigo-500/20 transition-colors focus:outline-none flex items-center gap-1.5 shadow-sm"
                >
                  <Target className="w-3.5 h-3.5" /> 回到今天
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          <div className="flex gap-2.5">
            <button className="p-2 rounded-full border border-white/5 hover:bg-white/5 text-zinc-400 hover:text-white transition-colors shadow-sm focus:outline-none bg-[#1a1a1f]"
                onClick={() => changeDate(-1)}><ChevronLeft className="w-5 h-5"/></button>
            <button className="p-2 rounded-full border border-white/5 hover:bg-white/5 text-zinc-400 hover:text-white transition-colors shadow-sm focus:outline-none bg-[#1a1a1f]"
                onClick={() => changeDate(1)}><ChevronRight className="w-5 h-5"/></button>
          </div>
        </div>

        {/* Days grid */}
        <CalendarGrid 
           viewMode={viewMode} 
           currentDate={currentDate} 
           selectedDate={selectedDate} 
           onSelectDate={setSelectedDate} 
        />
      </div>

      {/* Details Area */}
      <div className="flex-1 flex flex-col relative z-20">
        <div className="flex items-center gap-4 mb-6 px-2">
          <h3 className="text-[20px] font-bold text-white tracking-wide">
            {`${selectedDate.getFullYear()}年${selectedDate.getMonth() + 1}月${selectedDate.getDate()}日`}
          </h3>
          <div className="bg-indigo-500/10 border border-indigo-500/20 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-widest text-indigo-400 uppercase">
             {records.length} Workouts
          </div>
        </div>

        {records.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 py-16 opacity-60">
             <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/5 shadow-inner">
               <Activity className="w-8 h-8 text-zinc-500" />
             </div>
             <p className="text-zinc-400 font-medium text-[15px] tracking-wide">No training records found for this date.</p>
             <p className="text-zinc-600 text-[13px] mt-2">Take a rest or start a new activity!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {records.map(r => <HistoryRecordCard key={r.id} record={r} />)}
          </div>
        )}
      </div>
    </motion.div>
  )
}

interface FavoriteCourse {
  id: string;
  level: string;
  bolts: number;
  title: string;
  calories: number;
  duration: number;
  coach: string;
  img: string;
}

const initialFavorites: FavoriteCourse[] = [
  {
    id: 'f1',
    level: 'Advanced',
    bolts: 5,
    title: 'High Intensity Interval Sprints',
    calories: 165,
    duration: 30,
    coach: 'Elena',
    img: 'https://images.unsplash.com/photo-1530143311094-34d807799e8f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'f2',
    level: 'Beginner',
    bolts: 2,
    title: 'HIIT Foundation & Core',
    calories: 165,
    duration: 30,
    coach: 'Elena',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'f3',
    level: 'Low_impact',
    bolts: 1,
    title: 'Power Walking Session',
    calories: 165,
    duration: 30,
    coach: 'Elena',
    img: 'https://images.unsplash.com/photo-1444491741275-3747c03c9964?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'f4',
    level: 'Advanced',
    bolts: 4,
    title: 'Mountain Endurance Climb',
    calories: 165,
    duration: 30,
    coach: 'Elena',
    img: 'https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'f5',
    level: 'Beginner',
    bolts: 3,
    title: 'Post-Run Mobility Flow',
    calories: 165,
    duration: 15,
    coach: 'Elena',
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'f6',
    level: 'Advanced',
    bolts: 5,
    title: 'Elite Speed Intervals',
    calories: 210,
    duration: 45,
    coach: 'Elena',
    img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=800&auto=format&fit=crop'
  },
];

function ProfileFavorites() {
  const [favorites, setFavorites] = useState<FavoriteCourse[]>(initialFavorites);

  const handleUnsubscribe = (id: string) => {
    setFavorites(prev => prev.filter(course => course.id !== id));
  };

  return (
    <motion.div 
      key="favorites"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-[1050px] mx-auto pt-10 px-12 flex flex-col min-h-full"
    >
      <header className="flex justify-between items-center mb-10">
        <h2 className="text-[26px] font-bold tracking-tight text-white font-sans">My Favorites</h2>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        <AnimatePresence>
          {favorites.map(course => (
            <motion.div 
              key={course.id} 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group relative bg-[#18181b]/40 rounded-2xl overflow-hidden border border-white/5 flex flex-col hover:border-indigo-500/30 transition-all duration-300"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                 <img src={course.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" alt={course.title} />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e]/80 via-transparent to-transparent" />
                 
                 {/* Unsubscribe Icon Button */}
                 <button 
                  onClick={() => handleUnsubscribe(course.id)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all duration-300 z-10 shadow-lg"
                  title="Unsubscribe"
                 >
                   <Heart className="w-5 h-5 fill-current" />
                 </button>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">{course.level}</span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Zap key={i} className={`w-3 h-3 ${i < course.bolts ? 'text-indigo-400 fill-indigo-400' : 'text-zinc-800'}`} />
                    ))}
                  </div>
                </div>

                <h4 className="text-white font-bold text-[16px] leading-[1.3] mb-2 font-sans tracking-tight line-clamp-2 h-auto">
                  {course.title}
                </h4>
                
                <div className="flex items-center justify-between text-zinc-400 text-[12px] font-medium tracking-wide">
                   <div className="flex items-center gap-1.5 opacity-60">
                     <span>{course.calories}kcal</span>
                     <span className="text-zinc-700">•</span>
                     <span>{course.duration}min</span>
                   </div>
                   <div className="opacity-50 font-bold">
                      Coach {course.coach}
                   </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {favorites.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 opacity-40">
           <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/5 shadow-inner">
             <Heart className="w-10 h-10 text-zinc-500" />
           </div>
           <p className="text-zinc-400 font-bold text-lg">No favorite courses yet</p>
           <p className="text-zinc-600 text-sm mt-2">Courses you like will appear here.</p>
        </div>
      )}
    </motion.div>
  );
}

function SettingsScreen({ 
  username, 
  profilePhoto, 
  gender,
  birthdate,
  height,
  weight,
  onUsernameUpdate, 
  onPhotoUpdate, 
  onGenderUpdate,
  onBirthdateUpdate,
  onHeightUpdate,
  onWeightUpdate,
  onBack 
}: { 
  username: string;
  profilePhoto: string;
  gender: string;
  birthdate: string;
  height: string;
  weight: string;
  onUsernameUpdate: (name: string) => void;
  onPhotoUpdate: (photo: string) => void;
  onGenderUpdate: (gender: string) => void;
  onBirthdateUpdate: (date: string) => void;
  onHeightUpdate: (height: string) => void;
  onWeightUpdate: (weight: string) => void;
  onBack: () => void;
}) {
  const [activeSetting, setActiveSetting] = useState('profile');
  const [showSystemReset, setShowSystemReset] = useState(false);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [usernameInput, setUsernameInput] = useState(username);
  const [genderInput, setGenderInput] = useState(gender);
  const [showGenderModal, setShowGenderModal] = useState(false);
  const [birthdateInput, setBirthdateInput] = useState(birthdate);
  const [showBirthdateModal, setShowBirthdateModal] = useState(false);
  const [heightInput, setHeightInput] = useState(height);
  const [showHeightModal, setShowHeightModal] = useState(false);
  const [weightInput, setWeightInput] = useState(weight);
  const [showWeightModal, setShowWeightModal] = useState(false);
  const [showAccountSecondary, setShowAccountSecondary] = useState(false);
  const [showMembershipSecondary, setShowMembershipSecondary] = useState(false);
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [redeemCode, setRedeemCode] = useState('');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  
  // Language & Location States
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [timezone, setTimezone] = useState('GMT+13:00 Tokelau Time');
  const [autoTime, setAutoTime] = useState(true);
  const [useMetricSpeed, setUseMetricSpeed] = useState(true);
  const [showLanguageSelect, setShowLanguageSelect] = useState(false);
  const [showTimezoneSelect, setShowTimezoneSelect] = useState(false);
  const [showDateTime, setShowDateTime] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [timeValue, setTimeValue] = useState({ hour: 8, minute: 54, period: 'AM' });
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 25)); // April 25, 2026
  const [use24Hour, setUse24Hour] = useState(true);

  const [wifiNetworks, setWifiNetworks] = useState([
    { id: '1', ssid: 'google_up_up', status: 'connected', security: 'WPA2', signal: 4 },
    { id: '2', ssid: 'yesoul123', status: 'saved', security: 'WPA2', signal: 3 },
    { id: '3', ssid: 'H3C_3864A7', status: 'available', security: 'WPA2', signal: 2 },
    { id: '4', ssid: 'HP-Print-99-LaserJet Pro', status: 'available', security: 'WPA2', signal: 1 },
    { id: '5', ssid: 'google_extranet', status: 'available', security: 'WPA/WPA2', signal: 4 },
  ]);
  const [selectedWifi, setSelectedWifi] = useState<any>(null);
  const [showWifiConnect, setShowWifiConnect] = useState(false);
  const [showWifiDetails, setShowWifiDetails] = useState(false);
  const [showAddWifi, setShowAddWifi] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

  // Display State
  const [brightness, setBrightness] = useState(100);

  // Sound Levels State
  const [systemVolume, setSystemVolume] = useState(70);
  const [voiceVolume, setVoiceVolume] = useState(85);
  const [courseVolume, setCourseVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setShowCamera(false);
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setCameraStream(stream);
      setShowCamera(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
    }
  };

  const capturePhoto = () => {
    const mockCapturedPhoto = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop";
    onPhotoUpdate(mockCapturedPhoto);
    stopCamera();
    setShowPhotoModal(false);
  };

  const categories = [
    { id: 'profile', label: 'Profile info', desc: 'Account details and preferences', icon: User },
    { id: 'wifi', label: 'Wi-Fi', desc: 'Manage wireless connections', icon: Wifi },
    { id: 'audio', label: 'Audio', desc: 'Mute speakers and volume', icon: Volume2 },
    { id: 'display', label: 'Display', desc: 'Brightness, timeout and wake options', icon: Monitor },
    { id: 'accessibility', label: 'Accessibility', desc: 'Visual and motor assistance', icon: AccessibilityIcon },
    { id: 'language', label: 'Language & Location', desc: 'Regional settings and time', icon: Globe },
    { id: 'system', label: 'System', desc: 'Factory reset, updates', icon: Globe },
    { id: 'about', label: 'About', desc: 'Version and regulatory info', icon: Info },
    { id: 'support', label: 'Help and Support', desc: 'Diagnostic apps and utilities', icon: HelpCircle },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex h-screen w-full bg-[#0c0c0e] overflow-hidden select-none font-sans text-white relative"
    >
      {/* Brightness Overlay */}
      <div 
        className="absolute inset-0 z-[200] pointer-events-none bg-black transition-opacity duration-300"
        style={{ opacity: (100 - brightness) * 0.007 }} // Max 70% dimming for visibility
      />
      {/* Settings Sub-Sidebar */}
      <div className="w-[380px] h-full border-r border-white/5 flex flex-col py-8 px-4 overflow-y-auto bg-[#121214] relative z-10">
        <div className="flex items-center gap-4 px-5 mb-8">
          <button 
            onClick={onBack}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-[24px] font-bold text-white tracking-tight">Settings</h2>
        </div>
        
        <nav className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveSetting(cat.id);
                setShowSystemReset(false);
                setShowLanguageSelect(false);
                setShowTimezoneSelect(false);
                setShowDateTime(false);
              }}
              className={`w-full flex items-start gap-4 px-5 py-4 rounded-2xl transition-all duration-300 text-left group ${
                activeSetting === cat.id 
                  ? 'bg-indigo-500 shadow-lg shadow-indigo-500/20' 
                  : 'hover:bg-white/5'
              }`}
            >
              <div className={`mt-0.5 p-2 rounded-xl ${activeSetting === cat.id ? 'bg-white/20' : 'bg-white/5 text-zinc-400 group-hover:text-white active:scale-95 transition-all'}`}>
                <cat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className={`text-[15px] font-bold tracking-wide ${activeSetting === cat.id ? 'text-white' : 'text-zinc-300'}`}>
                  {cat.label}
                </div>
                <div className={`text-[12px] font-medium leading-relaxed mt-0.5 ${activeSetting === cat.id ? 'text-indigo-100' : 'text-zinc-500'}`}>
                  {cat.desc}
                </div>
              </div>
            </button>
          ))}
        </nav>
      </div>

      {/* Settings Sub-Content */}
      <div className="flex-1 h-full overflow-y-auto px-10 py-12 bg-black/20">
        <AnimatePresence mode="wait">
          {activeSetting === 'wifi' && (
            <motion.div
              key="wifi-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-[1400px]"
            >
              <div className="flex items-center justify-between mb-12 pb-8 border-b border-white/5">
                <h1 className="text-[56px] font-bold text-white tracking-tighter">Wi-Fi</h1>
                <div className="flex items-center gap-6">
                  <button 
                    onClick={() => {
                      setIsScanning(true);
                      setTimeout(() => setIsScanning(false), 2000);
                    }}
                    disabled={!wifiEnabled || isScanning}
                    className={`p-3 rounded-2xl bg-white/5 text-zinc-400 hover:text-white transition-all transform active:scale-90 ${isScanning ? 'animate-spin' : ''}`}
                  >
                    <RefreshCcw className="w-6 h-6" />
                  </button>
                  <div className="flex items-center gap-4">
                    <span className="text-[16px] font-bold text-zinc-400">{wifiEnabled ? 'On' : 'Off'}</span>
                    <button 
                      onClick={() => setWifiEnabled(!wifiEnabled)}
                      className={`w-16 h-9 rounded-full relative transition-colors duration-300 ${wifiEnabled ? 'bg-indigo-500' : 'bg-zinc-800'}`}
                    >
                      <motion.div 
                        animate={{ x: wifiEnabled ? 32 : 4 }}
                        className="absolute top-1.5 w-6 h-6 rounded-full bg-white shadow-md shadow-black/20"
                      />
                    </button>
                  </div>
                </div>
              </div>

              <div className={`space-y-3 transition-opacity duration-500 ${wifiEnabled ? 'opacity-100' : 'opacity-30 pointer-events-none'}`}>
                {/* Connected Network */}
                {wifiNetworks.filter(n => n.status === 'connected').map(network => (
                  <div 
                    key={network.id}
                    onClick={() => {
                      setSelectedWifi(network);
                      setShowWifiDetails(true);
                    }}
                    className="flex items-center justify-between p-7 bg-white/5 rounded-[2rem] border border-white/5 group cursor-pointer hover:border-indigo-500/30 transition-all font-sans"
                  >
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-sans">
                        <Wifi className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-[18px] font-bold text-white font-sans">{network.ssid}</div>
                        <div className="text-[14px] font-medium text-indigo-400 font-sans">Connected</div>
                      </div>
                    </div>
                    <SettingsIcon className="w-6 h-6 text-zinc-500 group-hover:text-white transition-all transform group-hover:rotate-45" />
                  </div>
                ))}

                <div className="pt-8 mb-4">
                  <h3 className="text-[13px] font-bold text-zinc-500 uppercase tracking-[0.2em] px-4 font-sans">Available Networks</h3>
                </div>

                {wifiNetworks.filter(n => n.status !== 'connected').map((network, i) => (
                   <div 
                    key={network.id} 
                    onClick={() => {
                      setSelectedWifi(network);
                      if (network.status === 'saved') {
                        // Directly connect if saved, or show details
                        setShowWifiDetails(true);
                      } else {
                        setShowWifiConnect(true);
                      }
                    }}
                    className="flex items-center justify-between p-7 hover:bg-white/5 rounded-[2rem] transition-all cursor-pointer group font-sans"
                   >
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-600 group-hover:text-zinc-400 transition-colors">
                          <Wifi className="w-6 h-6" />
                        </div>
                        <div className="font-sans">
                          <div className="text-[18px] font-bold text-zinc-400 group-hover:text-white transition-colors font-sans">{network.ssid}</div>
                          <div className="text-[14px] font-medium text-zinc-500 font-sans">
                            {network.status === 'saved' ? 'Saved' : network.security}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Signal className={`w-5 h-5 ${network.signal >= 3 ? 'text-zinc-400' : 'text-zinc-600'} group-hover:text-zinc-300`} />
                        {network.security !== 'Open' && (
                          <Shield className="w-4 h-4 text-zinc-700 group-hover:text-zinc-500 transition-colors" />
                        )}
                      </div>
                   </div>
                ))}

                <button 
                  onClick={() => setShowAddWifi(true)}
                  className="w-full flex items-center gap-5 p-7 hover:bg-white/5 rounded-[2rem] transition-all group font-sans"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-600 group-hover:text-indigo-400 transition-colors">
                    <Plus className="w-6 h-6" />
                  </div>
                  <div className="text-[18px] font-bold text-zinc-400 group-hover:text-white transition-colors font-sans">Add Network</div>
                </button>
              </div>
            </motion.div>
          )}

          {activeSetting === 'display' && (
            <motion.div
              key="display-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-[1400px] w-full"
            >
              <h1 className="text-[56px] font-bold text-white tracking-tighter mb-12">Display</h1>

              <div className="space-y-6">
                <div className="bg-white/5 border border-white/5 p-10 rounded-[3rem] group hover:bg-white/[0.08] transition-all duration-500">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                        <Sun className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-[20px] font-bold text-white mb-1">Brightness</h3>
                        <p className="text-[14px] font-medium text-zinc-500">Adjust screen light intensity</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[24px] font-bold text-white font-mono">{brightness}%</span>
                    </div>
                  </div>

                  <div className="relative h-12 flex items-center group/slider">
                    <div className="absolute inset-0 h-3 bg-white/5 rounded-full my-auto transition-colors group-hover/slider:bg-white/10" />
                    <div 
                      className="absolute left-0 h-3 bg-indigo-500 rounded-full my-auto shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                      style={{ width: `${brightness}%` }} 
                    />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={brightness}
                      onChange={(e) => setBrightness(parseInt(e.target.value))}
                      className="absolute inset-0 w-full h-12 opacity-0 cursor-pointer z-10"
                    />
                    <motion.div 
                      className="absolute w-8 h-8 bg-white rounded-full shadow-xl border-4 border-indigo-500 pointer-events-none"
                      animate={{ left: `calc(${brightness}% - 16px)` }}
                      transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeSetting === 'profile' && (
            <motion.div
              key="profile-info-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-[1400px] w-full pb-20"
            >
              <h1 className="text-[56px] font-bold text-white tracking-tighter mb-12">Profile info</h1>
              
              <div className="space-y-4">
                {/* Avatar Item */}
                <div className="bg-white/5 border border-white/5 p-6 rounded-[2.5rem] flex items-center justify-between group hover:bg-white/[0.08] transition-all duration-300">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full overflow-hidden outline outline-2 outline-offset-4 outline-white/10 group-hover:outline-indigo-500 transition-all duration-500 shadow-2xl flex items-center justify-center bg-gradient-to-br from-indigo-500/20 to-purple-600/20">
                      {profilePhoto ? (
                        <img
                          src={profilePhoto}
                          className="w-full h-full object-cover"
                          alt="Profile"
                        />
                      ) : (
                        <div className="text-white text-3xl font-impact leading-none">D</div>
                      )}
                    </div>
                    <div>
                      <div className="text-[13px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1.5">Profile Photo</div>
                      <div className="text-[15px] font-medium text-zinc-400">Update your avatar and personal identity</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowPhotoModal(true)}
                    className="px-8 py-3 rounded-2xl bg-white/5 text-zinc-300 font-bold hover:bg-indigo-500 hover:text-white transition-all transform active:scale-95 shadow-lg"
                  >
                    Edit
                  </button>
                </div>

                {/* Other Fields */}
                {[
                  { label: 'Username', value: username, icon: UserCircle, onClick: () => {
                    setUsernameInput(username);
                    setShowUsernameModal(true);
                  }},
                  { label: 'Birthday', value: birthdate, icon: Cake, onClick: () => {
                    setBirthdateInput(birthdate);
                    setShowBirthdateModal(true);
                  }},
                  { label: 'Height', value: height, icon: Ruler, onClick: () => {
                    setHeightInput(height);
                    setShowHeightModal(true);
                  }},
                  { label: 'Weight', value: weight, icon: Scale, onClick: () => {
                    setWeightInput(weight);
                    setShowWeightModal(true);
                  }},
                  { label: 'Gender', value: gender, icon: VenusAndMars, onClick: () => {
                    setGenderInput(gender);
                    setShowGenderModal(true);
                  }},
                  { label: 'Membership', value: 'Member Benefits & Redeem Code', icon: Crown, isSecondary: true, onClick: () => {
                    setShowMembershipSecondary(true);
                  }},
                  { label: 'Account & Password', value: 'Security, password, and email', icon: Lock, isSecondary: true, onClick: () => {
                    setShowAccountSecondary(true);
                  }},
                ].map((field, i) => (
                  <div key={i} className="bg-white/5 border border-white/5 p-8 rounded-[2.5rem] flex items-center justify-between group hover:bg-white/[0.08] transition-all duration-300">
                    <div className="flex items-center gap-7">
                      <div className="p-4 rounded-2xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300 shadow-inner">
                        <field.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-[13px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1.5">{field.label}</div>
                        <div className="text-[22px] font-bold text-white transition-colors tracking-tight">{(field as any).value}</div>
                      </div>
                    </div>
                    {(field as any).isSecondary ? (
                      <button 
                        onClick={(field as any).onClick}
                        className="p-5 rounded-[1.5rem] bg-white/5 text-zinc-300 hover:bg-indigo-500 hover:text-white transition-all transform active:scale-90"
                      >
                        <ChevronRight className="w-7 h-7" />
                      </button>
                    ) : (
                      <button 
                        onClick={(field as any).onClick}
                        className="px-8 py-3 rounded-2xl bg-white/5 text-zinc-300 font-bold hover:bg-indigo-500 hover:text-white transition-all transform active:scale-95 shadow-lg"
                      >
                        Edit
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <AnimatePresence>
                {showMembershipSecondary && (
                  <motion.div
                    initial={{ x: '100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ type: "spring", damping: 30, stiffness: 300 }}
                    className="absolute inset-0 z-50 bg-[#0a0a0b] p-12 overflow-y-auto"
                  >
                    <div className="max-w-[1400px] mx-auto pt-10">
                      <div className="flex items-center gap-6 mb-16">
                        <button 
                          onClick={() => setShowMembershipSecondary(false)}
                          className="p-5 rounded-3xl bg-white/5 text-zinc-400 hover:text-white transition-all transform active:scale-90"
                        >
                          <ArrowLeft className="w-8 h-8" />
                        </button>
                        <h2 className="text-[42px] font-bold text-white tracking-tighter">Membership</h2>
                      </div>

                      <div className="space-y-4">
                        {[
                          { label: 'Member Benefits', value: 'View your exclusive privileges', icon: Star },
                          { label: 'Redeem Code', value: 'Enter code to claim rewards', icon: Ticket, onClick: () => setShowRedeemModal(true) }
                        ].map((item, idx) => (
                          <div 
                            key={idx} 
                            onClick={(item as any).onClick}
                            className="bg-white/5 border border-white/5 p-8 rounded-[2.5rem] flex items-center justify-between group hover:bg-white/[0.08] transition-all duration-300 cursor-pointer"
                          >
                            <div className="flex items-center gap-7">
                              <div className="p-4 rounded-2xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300 shadow-inner">
                                <item.icon className="w-6 h-6" />
                              </div>
                              <div>
                                <div className="text-[13px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1.5">{item.label}</div>
                                <div className="text-[20px] font-bold text-white transition-colors tracking-tight">{item.value}</div>
                              </div>
                            </div>
                            <ChevronRight className="w-6 h-6 text-zinc-600 group-hover:text-white transition-colors" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {showAccountSecondary && (
                  <motion.div
                    initial={{ x: '100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ type: "spring", damping: 30, stiffness: 300 }}
                    className="absolute inset-0 z-50 bg-[#0a0a0b] p-12 overflow-y-auto"
                  >
                    <div className="max-w-[1400px] mx-auto pt-10">
                      <div className="flex items-center gap-6 mb-16">
                        <button 
                          onClick={() => setShowAccountSecondary(false)}
                          className="p-5 rounded-3xl bg-white/5 text-zinc-400 hover:text-white transition-all transform active:scale-90"
                        >
                          <ArrowLeft className="w-8 h-8" />
                        </button>
                        <h2 className="text-[42px] font-bold text-white tracking-tighter">Account & Security</h2>
                      </div>

                      <div className="space-y-4">
                        {[
                          { label: 'Email Address', value: 'sarah.miller@fitness.com', icon: Mail },
                          { label: 'Change Password', value: 'Update your account password', icon: KeyRound, onClick: () => setShowPasswordModal(true) },
                          { label: 'Screen Lock', value: 'PIN and biometric security', icon: Lock }
                        ].map((item, idx) => (
                          <div 
                            key={idx} 
                            onClick={(item as any).onClick}
                            className="bg-white/5 border border-white/5 p-8 rounded-[2.5rem] flex items-center justify-between group hover:bg-white/[0.08] transition-all duration-300 cursor-pointer"
                          >
                            <div className="flex items-center gap-7">
                              <div className="p-4 rounded-2xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300 shadow-inner">
                                <item.icon className="w-6 h-6" />
                              </div>
                              <div>
                                <div className="text-[13px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1.5">{item.label}</div>
                                <div className="text-[20px] font-bold text-white transition-colors tracking-tight">{item.value}</div>
                              </div>
                            </div>
                            <ChevronRight className="w-6 h-6 text-zinc-600 group-hover:text-white transition-colors" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>


            </motion.div>
          )}

          {activeSetting === 'audio' && (
            <motion.div
              key="audio-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-[1400px] w-full"
            >
              <h1 className="text-[56px] font-bold text-white tracking-tighter mb-12">Audio</h1>

              <div className="space-y-6">
                {[
                  { label: 'System Sound', value: systemVolume, setter: setSystemVolume, icon: Speaker, desc: 'Feedback and alert tones' },
                  { label: 'Voice', value: voiceVolume, setter: setVoiceVolume, icon: Mic2, desc: 'Running coach and voice prompts' },
                  { label: 'Course Sound', value: courseVolume, setter: setCourseVolume, icon: Music, desc: 'Music and sound effects during courses' },
                ].map((item, idx) => {
                  const effectiveValue = isMuted ? 0 : item.value;
                  return (
                    <div key={idx} className={`bg-white/5 border border-white/5 p-10 rounded-[3rem] group hover:bg-white/[0.08] transition-all duration-500 ${isMuted ? 'opacity-60 grayscale-[0.5]' : ''}`}>
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-6">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${isMuted ? 'bg-zinc-800 text-zinc-500' : 'bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white'}`}>
                            <item.icon className="w-7 h-7" />
                          </div>
                          <div>
                            <h3 className="text-[20px] font-bold text-white mb-1">{item.label}</h3>
                            <p className="text-[14px] font-medium text-zinc-500">{item.desc}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-[24px] font-bold text-white font-mono">{effectiveValue}%</span>
                        </div>
                      </div>

                      <div className="relative h-12 flex items-center group/slider">
                        <div className="absolute inset-0 h-3 bg-white/5 rounded-full my-auto transition-colors group-hover/slider:bg-white/10" />
                        <div 
                          className={`absolute left-0 h-3 rounded-full my-auto shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all duration-300 ${isMuted ? 'bg-zinc-600' : 'bg-indigo-500'}`}
                          style={{ width: `${effectiveValue}%` }} 
                        />
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={item.value}
                          onChange={(e) => {
                            item.setter(parseInt(e.target.value));
                            if (isMuted) setIsMuted(false);
                          }}
                          className="absolute inset-0 w-full h-12 opacity-0 cursor-pointer z-10"
                        />
                        <motion.div 
                          className={`absolute w-8 h-8 rounded-full shadow-xl border-4 pointer-events-none transition-colors duration-300 ${isMuted ? 'bg-zinc-400 border-zinc-600' : 'bg-white border-indigo-500'}`}
                          animate={{ left: `calc(${effectiveValue}% - 16px)` }}
                          transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div 
                className="mt-12 p-8 rounded-[2.5rem] bg-indigo-500/5 border border-indigo-500/10 flex items-center justify-between group hover:bg-indigo-500/10 transition-all cursor-pointer"
                onClick={() => setIsMuted(!isMuted)}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${isMuted ? 'bg-red-500 text-white' : 'bg-indigo-500/10 text-indigo-400'}`}>
                    <VolumeX className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-white mb-1">Mute all sounds</h3>
                    <p className="text-zinc-500 text-[14px]">Quickly silence all audio outputs</p>
                  </div>
                </div>
                <div className={`w-14 h-8 rounded-full flex items-center px-1.5 transition-all duration-300 ${isMuted ? 'bg-indigo-500' : 'bg-zinc-800 group-hover:bg-zinc-700'}`}>
                  <motion.div 
                    layout
                    className={`w-5 h-5 bg-white rounded-full shadow-lg ${!isMuted ? 'bg-zinc-500' : ''}`}
                    animate={{ x: isMuted ? 24 : 0 }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {activeSetting === 'language' && (
            <motion.div
              key="language-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-[1400px] w-full"
            >
              {!showLanguageSelect && !showTimezoneSelect && !showDateTime ? (
                <>
                  <h1 className="text-[56px] font-bold text-white tracking-tighter mb-12">Language & Location</h1>

                  <div className="space-y-2">
                    <button 
                      className="w-full px-10 py-8 rounded-[2.5rem] hover:bg-white/5 transition-all text-left flex items-center justify-between group"
                      onClick={() => setShowLanguageSelect(true)}
                    >
                      <div className="space-y-1">
                        <h3 className="text-[28px] font-bold text-white tracking-tight">Languages</h3>
                        <p className="text-[18px] text-zinc-400 group-hover:text-zinc-300 transition-colors">{selectedLanguage}, English (Australia), and...</p>
                      </div>
                      <ChevronRight className="w-8 h-8 text-zinc-700 group-hover:text-white transition-all transform group-hover:translate-x-1" />
                    </button>

                    <button 
                      className="w-full px-10 py-8 rounded-[2.5rem] hover:bg-white/5 transition-all text-left flex items-center justify-between group"
                      onClick={() => setShowTimezoneSelect(true)}
                    >
                      <div className="space-y-1">
                        <h3 className="text-[28px] font-bold text-white tracking-tight">Time zone</h3>
                        <p className="text-[18px] text-zinc-400 group-hover:text-zinc-300 transition-colors">{timezone}</p>
                      </div>
                      <ChevronRight className="w-8 h-8 text-zinc-700 group-hover:text-white transition-all transform group-hover:translate-x-1" />
                    </button>

                    <button 
                      className="w-full px-10 py-8 rounded-[2.5rem] hover:bg-white/5 transition-all text-left flex items-center justify-between group"
                      onClick={() => setShowDateTime(true)}
                    >
                      <div className="space-y-1">
                        <h3 className="text-[28px] font-bold text-white tracking-tight">Date & time</h3>
                        <p className="text-[18px] text-zinc-400 group-hover:text-zinc-300 transition-colors">{timezone}</p>
                      </div>
                      <ChevronRight className="w-8 h-8 text-zinc-700 group-hover:text-white transition-all transform group-hover:translate-x-1" />
                    </button>

                    <div 
                      className="w-full px-10 py-8 rounded-[2.5rem] flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-all"
                      onClick={() => setUseMetricSpeed(!useMetricSpeed)}
                    >
                      <div className="space-y-1">
                        <h3 className="text-[28px] font-bold text-white tracking-tight">Use metric speed units (km/h)</h3>
                        <p className="text-[18px] text-zinc-500">Choose between Metric (km/h) and Imperial (mph)</p>
                      </div>
                      <div className={`w-16 h-9 rounded-full flex items-center px-1.5 transition-all duration-300 ${useMetricSpeed ? 'bg-emerald-500' : 'bg-zinc-800'}`}>
                        <motion.div 
                          layout
                          className="w-6 h-6 bg-white rounded-full shadow-lg"
                          animate={{ x: useMetricSpeed ? 28 : 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : showLanguageSelect ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="flex items-center gap-6 mb-12">
                    <button 
                      onClick={() => setShowLanguageSelect(false)}
                      className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-all"
                    >
                      <ArrowLeft className="w-8 h-8" />
                    </button>
                    <h1 className="text-[56px] font-bold text-white tracking-tighter">Languages</h1>
                  </div>

                  <div className="space-y-2">
                    {[
                      'English',
                      'Français',
                      'Deutsch',
                      'Español',
                      '简体中文'
                    ].map((item) => (
                      <button 
                        key={item}
                        onClick={() => {
                          setSelectedLanguage(item);
                          setShowLanguageSelect(false);
                        }}
                        className={`w-full p-8 rounded-[2rem] hover:bg-white/5 transition-all text-left flex items-center justify-between group ${
                          selectedLanguage === item ? 'bg-white/5' : ''
                        }`}
                      >
                        <span className={`text-[24px] font-medium transition-colors ${
                          selectedLanguage === item ? 'text-indigo-400' : 'text-zinc-300 group-hover:text-white'
                        }`}>
                          {item}
                        </span>
                        {selectedLanguage === item && (
                          <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : showDateTime ? (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="flex items-center gap-6 mb-12">
                    <button 
                      onClick={() => setShowDateTime(false)}
                      className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-all"
                    >
                      <ArrowLeft className="w-8 h-8" />
                    </button>
                    <h1 className="text-[56px] font-bold text-white tracking-tighter">Date & time</h1>
                  </div>

                  <div className="space-y-8 px-4">
                    <div 
                      className="w-full flex items-center justify-between group cursor-pointer py-4"
                      onClick={() => setAutoTime(!autoTime)}
                    >
                      <div className="space-y-1">
                        <h3 className="text-[24px] font-bold text-white tracking-tight">Set time automatically</h3>
                        <p className="text-[18px] text-zinc-500">Network-provided time and zone</p>
                      </div>
                      <div className={`w-16 h-9 rounded-full flex items-center px-1.5 transition-all duration-300 ${autoTime ? 'bg-indigo-500' : 'bg-zinc-800'}`}>
                        <motion.div 
                          layout
                          className="w-6 h-6 bg-white rounded-full shadow-lg"
                          animate={{ x: autoTime ? 28 : 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      </div>
                    </div>

                    <div className={`space-y-8 transition-opacity duration-300 ${autoTime ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
                      <div className="cursor-pointer group" onClick={() => setShowDatePicker(true)}>
                        <h3 className="text-[18px] font-bold text-zinc-400 mb-1">Date</h3>
                        <p className="text-[24px] font-bold text-white group-hover:text-indigo-400 transition-colors">
                          {currentDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                      <div className="cursor-pointer group" onClick={() => setShowTimePicker(true)}>
                        <h3 className="text-[18px] font-bold text-zinc-400 mb-1">Time</h3>
                        <p className="text-[24px] font-bold text-white group-hover:text-indigo-400 transition-colors">
                          {timeValue.hour}:{timeValue.minute < 10 ? `0${timeValue.minute}` : timeValue.minute} {timeValue.period}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 space-y-8 border-t border-white/5">
                       <div className="pt-4">
                         <h3 className="text-[16px] font-bold text-indigo-500 uppercase tracking-widest mb-4">Time format</h3>
                         <div 
                           className="flex items-center justify-between group cursor-pointer"
                           onClick={() => setUse24Hour(!use24Hour)}
                         >
                           <div>
                             <h3 className="text-[24px] font-bold text-white">Use 24-hour format</h3>
                             <p className="text-[18px] text-zinc-500">{use24Hour ? '13:00' : '1:00 PM'}</p>
                           </div>
                           <div className={`w-16 h-9 rounded-full flex items-center px-1.5 transition-all duration-300 ${use24Hour ? 'bg-indigo-500' : 'bg-zinc-800'}`}>
                            <motion.div 
                              layout
                              className="w-6 h-6 bg-white rounded-full shadow-lg"
                              animate={{ x: use24Hour ? 28 : 0 }}
                              transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                          </div>
                         </div>
                       </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="flex items-center gap-6 mb-12">
                    <button 
                      onClick={() => setShowTimezoneSelect(false)}
                      className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-all"
                    >
                      <ArrowLeft className="w-8 h-8" />
                    </button>
                    <h1 className="text-[56px] font-bold text-white tracking-tighter">Time zone</h1>
                  </div>

                  <div className="space-y-2 h-[600px] overflow-y-auto pr-4 no-scrollbar">
                    {[
                      'GMT-12:00 International Date Line West',
                      'GMT-11:00 Midway Island, Samoa',
                      'GMT-10:00 Hawaii',
                      'GMT-09:00 Alaska',
                      'GMT-08:00 Pacific Time (US & Canada)',
                      'GMT-07:00 Mountain Time (US & Canada)',
                      'GMT-06:00 Central Time (US & Canada)',
                      'GMT-05:00 Eastern Time (US & Canada)',
                      'GMT-04:00 Atlantic Time (Canada)',
                      'GMT-03:00 Buenos Aires, Georgetown',
                      'GMT-02:00 Mid-Atlantic',
                      'GMT-01:00 Azores, Cape Verde Islands',
                      'GMT+00:00 Western Europe Time, London',
                      'GMT+01:00 Central Europe Time, Paris',
                      'GMT+02:00 Eastern Europe Time, Athens',
                      'GMT+03:00 Moscow, Baghdad',
                      'GMT+04:00 Abu Dhabi, Muscat',
                      'GMT+05:00 Islamabad, Karachi',
                      'GMT+06:00 Almaty, Novosibirsk',
                      'GMT+07:00 Bangkok, Hanoi, Jakarta',
                      'GMT+08:00 Beijing, Perth, Singapore',
                      'GMT+09:00 Tokyo, Seoul',
                      'GMT+10:00 Brisbane, Canberra, Sydney',
                      'GMT+11:00 Magadan, Solomon Islands',
                      'GMT+12:00 Auckland, Wellington',
                      'GMT+13:00 Tokelau Time'
                    ].sort((a, b) => {
                      const getOffset = (s: string) => {
                        const match = s.match(/GMT([+-])(\d+):(\d+)/);
                        if (!match) return 0;
                        const sign = match[1] === '+' ? 1 : -1;
                        return sign * (parseInt(match[2]) * 60 + parseInt(match[3]));
                      };
                      return getOffset(a) - getOffset(b);
                    }).map((item) => (
                      <button 
                        key={item}
                        onClick={() => {
                          setTimezone(item);
                          setShowTimezoneSelect(false);
                        }}
                        className={`w-full p-8 rounded-[2rem] hover:bg-white/5 transition-all text-left flex items-center justify-between group ${
                          timezone === item ? 'bg-white/5' : ''
                        }`}
                      >
                        <span className={`text-[24px] font-medium transition-colors ${
                          timezone === item ? 'text-indigo-400' : 'text-zinc-300 group-hover:text-white'
                        }`}>
                          {item}
                        </span>
                        {timezone === item && (
                          <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50" />
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeSetting === 'system' && (
            <motion.div
              key="system-pane"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-[1400px] w-full"
            >
              {!showSystemReset ? (
                <>
                  <h1 className="text-[56px] font-bold text-white tracking-tighter mb-12">System</h1>

                  <div className="space-y-4">
                    {[
                      { id: 'update', label: 'Software Update', icon: Smartphone, desc: 'Current version: 2.4.0' },
                      { id: 'dev', label: 'Developer Options', icon: Braces, desc: 'Advanced tools and debugging' },
                      { id: 'reset', label: 'Reset Options', icon: History, desc: 'Reset network, apps, or device' },
                    ].map((item, idx) => (
                      <button 
                        key={idx}
                        onClick={() => {
                          if (item.id === 'reset') setShowSystemReset(true);
                        }}
                        className="w-full bg-white/5 border border-white/5 p-8 rounded-[2.5rem] flex items-center justify-between group hover:bg-white/[0.08] transition-all duration-300 text-left"
                      >
                        <div className="flex items-center gap-6">
                          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                            <item.icon className="w-8 h-8" />
                          </div>
                          <div>
                            <h3 className="text-[20px] font-bold text-white mb-1">{item.label}</h3>
                            <p className="text-[14px] font-medium text-zinc-500">{item.desc}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-6 h-6 text-zinc-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="flex items-center gap-6 mb-12">
                    <button 
                      onClick={() => setShowSystemReset(false)}
                      className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-all"
                    >
                      <ArrowLeft className="w-8 h-8" />
                    </button>
                    <h1 className="text-[56px] font-bold text-white tracking-tighter">Reset options</h1>
                  </div>

                  <div className="space-y-2">
                    {[
                      "Reset Wi-Fi, mobile & Bluetooth",
                      "Erase all data (factory reset)"
                    ].map((item, idx) => (
                      <button 
                        key={idx}
                        className="w-full p-8 rounded-[2rem] hover:bg-white/5 transition-all text-left group"
                      >
                        <span className="text-[24px] font-medium text-zinc-300 group-hover:text-white transition-colors">
                          {item}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeSetting !== 'wifi' && activeSetting !== 'profile' && activeSetting !== 'audio' && activeSetting !== 'display' && activeSetting !== 'system' && activeSetting !== 'language' && (
             <motion.div 
               key="placeholder"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="flex flex-col items-center justify-center h-full opacity-30 mt-20"
             >
                <div className="w-32 h-32 rounded-[2.5rem] bg-white/5 flex items-center justify-center mb-10 border border-white/5 shadow-inner">
                  <SettingsIcon className="w-16 h-16" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Maintained</h2>
                <p className="mt-3 text-zinc-500 font-medium">This section is currently under background updates.</p>
             </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Profile Photo Modal */}
      <AnimatePresence>
        {showPhotoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setShowPhotoModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-[500px] bg-[#1c1c1e] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl"
            >
              <div className="p-10 flex flex-col items-center">
                <h3 className="text-[22px] font-bold text-white mb-10 tracking-tight">Profile Photo</h3>
                
                <div className="relative mb-10">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-500/20 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 shadow-xl">
                    {profilePhoto ? (
                      <img src={profilePhoto} className="w-full h-full object-cover" alt="Current" />
                    ) : (
                      <div className="text-white text-[48px] font-impact leading-none">D</div>
                    )}
                  </div>
                </div>

                <div className="w-full space-y-2 mb-10">
                  <button 
                    onClick={startCamera}
                    className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-white/5 transition-all group"
                  >
                    <div className="p-2.5 rounded-xl bg-white/5 text-zinc-400 group-hover:text-white transition-colors">
                      <Camera className="w-5 h-5" />
                    </div>
                    <span className="text-[16px] font-bold text-zinc-300 group-hover:text-white transition-colors">Take a photo</span>
                  </button>
                  <button className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-white/5 transition-all group">
                    <div className="p-2.5 rounded-xl bg-white/5 text-zinc-400 group-hover:text-white transition-colors">
                      <Upload className="w-5 h-5" />
                    </div>
                    <span className="text-[16px] font-bold text-zinc-300 group-hover:text-white transition-colors">Import from phone</span>
                  </button>
                  <button 
                    onClick={() => setShowRemoveConfirm(true)}
                    className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl hover:bg-rose-500/10 transition-all group"
                  >
                    <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500">
                      <XCircle className="w-5 h-5" />
                    </div>
                    <span className="text-[16px] font-bold text-rose-500">Remove current photo</span>
                  </button>
                </div>

                <div className="w-full grid grid-cols-1 gap-3">
                  <button 
                    onClick={() => setShowPhotoModal(false)}
                    className="w-full py-4 rounded-full bg-white text-emerald-600 font-bold text-[16px] hover:bg-emerald-50 active:scale-[0.98] transition-all shadow-lg"
                  >
                    Save
                  </button>
                  <button 
                    onClick={() => setShowPhotoModal(false)}
                    className="w-full py-4 rounded-full text-zinc-400 font-bold hover:text-white transition-colors active:scale-[0.98]"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Camera Simulation Modal */}
      <AnimatePresence>
        {showCamera && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-[800px] aspect-[4/3] bg-zinc-900 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl flex flex-col items-center justify-center"
            >
              <video 
                autoPlay 
                playsInline 
                ref={(el) => {
                  if (el && cameraStream) el.srcObject = cameraStream;
                }}
                className="w-full h-full object-cover grayscale-[0.2]"
              />
              
              {/* Camera Overlays */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                 <div className="w-64 h-64 rounded-full border-2 border-white/30 border-dashed" />
                 <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-[12px] font-bold text-white uppercase tracking-widest">Live View</span>
                 </div>
              </div>

              <div className="absolute bottom-12 flex items-center gap-6">
                <button 
                  onClick={stopCamera}
                  className="w-16 h-16 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-95"
                >
                  <XCircle className="w-8 h-8" />
                </button>
                <button 
                  onClick={capturePhoto}
                  className="w-24 h-24 rounded-full bg-white border-8 border-white/20 shadow-2xl flex items-center justify-center group active:scale-90 transition-all"
                >
                  <div className="w-16 h-16 rounded-full border-4 border-black/5 group-hover:border-black/10 transition-all" />
                </button>
                <div className="w-16 h-16" /> {/* Spacer */}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Remove Confirmation Modal */}
      <AnimatePresence>
        {showRemoveConfirm && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setShowRemoveConfirm(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="relative w-full max-w-[400px] bg-[#1c1c1e] rounded-[2rem] border border-white/5 p-8 flex flex-col items-center text-center shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center mb-6 text-rose-500">
                <XCircle className="w-8 h-8" />
              </div>
              <h4 className="text-white font-bold text-[20px] mb-3 tracking-tight">Remove Photo?</h4>
              <p className="text-zinc-400 text-[16px] leading-relaxed mb-10">
                移除当前照片，头像将恢复为默认状态
              </p>
              <div className="w-full grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setShowRemoveConfirm(false)}
                  className="py-4 rounded-2xl bg-white/5 text-zinc-400 font-bold hover:bg-white/10 hover:text-white transition-all active:scale-[0.95]"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    onPhotoUpdate("");
                    setShowRemoveConfirm(false);
                    setShowPhotoModal(false);
                  }}
                  className="py-4 rounded-2xl bg-rose-500 text-white font-bold hover:bg-rose-600 transition-all active:scale-[0.95] shadow-lg shadow-rose-500/20"
                >
                  Remove
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <UsernameModal 
        isOpen={showUsernameModal}
        onClose={() => setShowUsernameModal(false)}
        value={usernameInput}
        onChange={setUsernameInput}
        onSave={() => {
          onUsernameUpdate(usernameInput);
          setShowUsernameModal(false);
        }}
      />

      <GenderModal
        isOpen={showGenderModal}
        onClose={() => setShowGenderModal(false)}
        value={genderInput}
        onChange={setGenderInput}
        onSave={() => {
          onGenderUpdate(genderInput);
          setShowGenderModal(false);
        }}
      />

      <BirthdateModal
        isOpen={showBirthdateModal}
        onClose={() => setShowBirthdateModal(false)}
        value={birthdateInput}
        onChange={setBirthdateInput}
        onSave={() => {
          onBirthdateUpdate(birthdateInput);
          setShowBirthdateModal(false);
        }}
      />

      <HeightModal
        isOpen={showHeightModal}
        onClose={() => setShowHeightModal(false)}
        value={heightInput}
        onChange={setHeightInput}
        onSave={() => {
          onHeightUpdate(heightInput);
          setShowHeightModal(false);
        }}
      />

      <WeightModal
        isOpen={showWeightModal}
        onClose={() => setShowWeightModal(false)}
        value={weightInput}
        onChange={setWeightInput}
        onSave={() => {
          onWeightUpdate(weightInput);
          setShowWeightModal(false);
        }}
      />

      <RedeemCodeModal
        isOpen={showRedeemModal}
        onClose={() => {
          setShowRedeemModal(false);
          setRedeemCode('');
        }}
        value={redeemCode}
        onChange={setRedeemCode}
        onSave={() => {
          // Process redeem code logic here
          setShowRedeemModal(false);
          setRedeemCode('');
        }}
      />

      <PasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
      />

      <WifiConnectModal
        isOpen={showWifiConnect}
        onClose={() => setShowWifiConnect(false)}
        network={selectedWifi}
        onConnect={(networkId) => {
          setWifiNetworks(prev => prev.map(n => {
            if (n.id === networkId) return { ...n, status: 'connected' };
            if (n.status === 'connected') return { ...n, status: 'saved' };
            return n;
          }));
          setShowWifiConnect(false);
        }}
      />

      <WifiDetailsModal
        isOpen={showWifiDetails}
        onClose={() => setShowWifiDetails(false)}
        network={selectedWifi}
        onDisconnect={(networkId) => {
          setWifiNetworks(prev => prev.map(n => n.id === networkId ? { ...n, status: 'saved' } : n));
          setShowWifiDetails(false);
        }}
        onForget={(networkId) => {
          setWifiNetworks(prev => prev.map(n => n.id === networkId ? { ...n, status: 'available' } : n));
          setShowWifiDetails(false);
        }}
        onConnect={(networkId) => {
          setWifiNetworks(prev => prev.map(n => {
            if (n.id === networkId) return { ...n, status: 'connected' };
            if (n.status === 'connected') return { ...n, status: 'saved' };
            return n;
          }));
          setShowWifiDetails(false);
        }}
      />

      <WifiAddModal
        isOpen={showAddWifi}
        onClose={() => setShowAddWifi(false)}
        onAdd={(ssid, security) => {
          const newNet = {
            id: Math.random().toString(36).substr(2, 9),
            ssid,
            status: 'saved',
            security,
            signal: 4
          };
          setWifiNetworks(prev => [newNet, ...prev]);
          setShowAddWifi(false);
        }}
      />

      <DatePickerModal
        isOpen={showDatePicker}
        onClose={() => setShowDatePicker(false)}
        selectedDate={currentDate}
        onSave={(date: Date) => {
          setCurrentDate(date);
          setShowDatePicker(false);
        }}
      />

      <TimePickerModal
        isOpen={showTimePicker}
        onClose={() => setShowTimePicker(false)}
        value={timeValue}
        onSave={(val: any) => {
          setTimeValue(val);
          setShowTimePicker(false);
        }}
      />
    </motion.div>
  );
}

function WifiConnectModal({ isOpen, onClose, network, onConnect }: { isOpen: boolean, onClose: () => void, network: any, onConnect: (id: string) => void }) {
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  if (!network) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-2xl" onClick={onClose} />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 30 }} className="relative w-full max-w-[500px] bg-[#1c1c1e] rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl p-10 flex flex-col">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <Wifi className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-[24px] font-bold text-white tracking-tight">{network.ssid}</h3>
                <p className="text-zinc-500 font-medium">Enter password to connect</p>
              </div>
            </div>

            <div className="space-y-6 mb-10">
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  autoFocus
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-lg font-sans"
                />
                <button onClick={() => setShowPass(!showPass)} className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors">
                  {showPass ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
              <div className="flex items-center gap-3 px-2">
                <div className="w-5 h-5 rounded border border-white/20 flex items-center justify-center bg-white/5">
                  <div className="w-2.5 h-2.5 rounded-sm bg-indigo-500" />
                </div>
                <span className="text-zinc-400 text-sm font-medium">Connect automatically</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={onClose} className="py-4 rounded-full text-zinc-400 font-bold text-lg hover:text-white transition-colors">Cancel</button>
              <button
                disabled={password.length < 8 || isConnecting}
                onClick={() => {
                  setIsConnecting(true);
                  setTimeout(() => onConnect(network.id), 1500);
                }}
                className="py-4 rounded-full bg-white text-zinc-900 font-bold text-lg hover:bg-zinc-100 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isConnecting ? <RefreshCcw className="w-5 h-5 animate-spin" /> : 'Connect'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function WifiDetailsModal({ isOpen, onClose, network, onDisconnect, onForget, onConnect }: { isOpen: boolean, onClose: () => void, network: any, onDisconnect: (id: string) => void, onForget: (id: string) => void, onConnect: (id: string) => void }) {
  if (!network) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-2xl" onClick={onClose} />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 30 }} className="relative w-full max-w-[500px] bg-[#1c1c1e] rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl p-12 flex flex-col">
            <div className="items-center flex flex-col mb-10">
              <div className="w-20 h-20 rounded-3xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6">
                <Wifi className="w-10 h-10" />
              </div>
              <h3 className="text-[32px] font-bold text-white tracking-tighter mb-2">{network.ssid}</h3>
              <div className="px-4 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-sm font-bold uppercase tracking-wider">{network.status === 'connected' ? 'Connected' : 'Saved'}</div>
            </div>

            <div className="space-y-6 mb-12">
              <div className="flex items-center justify-between py-4 border-b border-white/5">
                <span className="text-zinc-500 font-bold uppercase text-xs tracking-widest">Signal Strength</span>
                <span className="text-white font-bold text-lg">{['Poor', 'Fair', 'Good', 'Excellent'][network.signal - 1]}</span>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-white/5">
                <span className="text-zinc-500 font-bold uppercase text-xs tracking-widest">Security</span>
                <span className="text-white font-bold text-lg">{network.security}</span>
              </div>
              <div className="flex items-center justify-between py-4 border-b border-white/5">
                <span className="text-zinc-500 font-bold uppercase text-xs tracking-widest">IP Address</span>
                <span className="text-white font-bold text-lg">192.168.1.{Math.floor(Math.random() * 254)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {network.status === 'connected' ? (
                <button onClick={() => onDisconnect(network.id)} className="w-full py-5 rounded-[2rem] bg-white/5 hover:bg-white/10 text-white font-bold text-lg transition-all flex items-center justify-center gap-3">
                   Disconnect
                </button>
              ) : (
                <button onClick={() => onConnect(network.id)} className="w-full py-5 rounded-[2rem] bg-white text-zinc-900 hover:bg-indigo-50 font-bold text-lg transition-all flex items-center justify-center gap-3">
                   Connect
                </button>
              )}
              <button 
                onClick={() => onForget(network.id)}
                className="w-full py-5 rounded-[2rem] bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white font-bold text-lg transition-all flex items-center justify-center gap-3 group"
              >
                 <Trash2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
                 Forget Network
              </button>
              <button onClick={onClose} className="w-full py-4 text-zinc-500 font-bold hover:text-white transition-colors">Close</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function WifiAddModal({ isOpen, onClose, onAdd }: { isOpen: boolean, onClose: () => void, onAdd: (ssid: string, security: string) => void }) {
  const [ssid, setSsid] = useState('');
  const [security, setSecurity] = useState('WPA/WPA2-Personal');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-2xl" onClick={onClose} />
          <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 30 }} className="relative w-full max-w-[500px] bg-[#1c1c1e] rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl p-10 flex flex-col">
            <h3 className="text-[28px] font-bold text-white mb-8 tracking-tighter">Add network</h3>
            
            <div className="space-y-6 mb-10">
              <div className="space-y-2">
                <label className="text-[11px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Network Name (SSID)</label>
                <input
                  type="text"
                  value={ssid}
                  onChange={(e) => setSsid(e.target.value)}
                  placeholder="Enter SSID"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-lg font-sans"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Security</label>
                <div className="grid grid-cols-1 gap-2">
                  {['None', 'WPA/WPA2-Personal', 'WPA3-Personal', '802.1x EAP'].map(s => (
                    <button
                      key={s}
                      onClick={() => setSecurity(s)}
                      className={`w-full text-left px-6 py-4 rounded-2xl transition-all font-bold ${security === s ? 'bg-indigo-500 text-white' : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <button onClick={onClose} className="py-4 rounded-full text-zinc-400 font-bold text-lg hover:text-white transition-colors">Cancel</button>
              <button
                disabled={ssid.length < 1}
                onClick={() => onAdd(ssid, security)}
                className="py-4 rounded-full bg-white text-zinc-900 font-bold text-lg hover:bg-indigo-50 transition-all disabled:opacity-30 flex items-center justify-center gap-2"
              >
                Save
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PasswordModal({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSave = () => {
    setError(null);
    if (!currentPass || !newPass || !confirmPass) {
      setError('Please fill in all fields');
      return;
    }
    if (newPass.length < 8) {
      setError('New password must be at least 8 characters long');
      return;
    }
    if (newPass !== confirmPass) {
      setError('New passwords do not match');
      return;
    }
    if (newPass === currentPass) {
      setError('New password cannot be the same as current password');
      return;
    }

    // Success simulation
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
      setCurrentPass('');
      setNewPass('');
      setConfirmPass('');
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-2xl"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="relative w-full max-w-[550px] bg-[#1c1c1e] rounded-[3rem] border border-white/10 overflow-hidden shadow-2xl p-10 flex flex-col items-center"
          >
            <h3 className="text-[28px] font-bold text-white mb-10 tracking-tight">Change password</h3>

            <div className="w-full space-y-4 mb-10">
              {/* Current Password */}
              <div className="relative group">
                <input
                  type={showCurrent ? "text" : "password"}
                  value={currentPass}
                  onChange={(e) => setCurrentPass(e.target.value)}
                  placeholder="Current password"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-lg"
                />
                <button 
                  onClick={() => setShowCurrent(!showCurrent)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  {showCurrent ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>

              {/* New Password */}
              <div className="relative group">
                <input
                  type={showNew ? "text" : "password"}
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  placeholder="New password"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-lg"
                />
                <button 
                  onClick={() => setShowNew(!showNew)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  {showNew ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>

              {/* Confirm New Password */}
              <div className="relative group">
                <input
                  type={showConfirm ? "text" : "password"}
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-all text-lg"
                />
                <button 
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  {showConfirm ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
              
              {error && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm font-medium px-2"
                >
                  {error}
                </motion.p>
              )}
            </div>

            <div className="w-full space-y-3">
              <button
                onClick={handleSave}
                disabled={success}
                className={`w-full py-5 rounded-full font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2 ${
                  success 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-white text-zinc-900 hover:bg-zinc-100 active:scale-[0.98]'
                }`}
              >
                {success ? (
                  <>Password Updated!</>
                ) : (
                  'Save'
                )}
              </button>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-full text-zinc-400 font-bold text-lg hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function WeightModal({
  isOpen,
  onClose,
  value,
  onChange,
  onSave
}: {
  isOpen: boolean;
  onClose: () => void;
  value: string;
  onChange: (v: string) => void;
  onSave: () => void;
}) {
  const isKg = value.includes('kg');
  const currentUnit = isKg ? 'kg' : 'lbs';
  const currentValue = value.split(' ')[0] || "150";

  const options = Array.from({ length: 401 }, (_, i) => (i + 30).toString());
  const units = ['lbs', 'kg'];

  const updateWeight = (newVal: string, newUnit: string) => {
    onChange(`${newVal} ${newUnit}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-[550px] bg-[#1c1c1e] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl p-10 flex flex-col items-center"
          >
            <h3 className="text-[28px] font-bold text-white mb-10 tracking-tight">Weight</h3>

            <div className="w-full flex items-center justify-center gap-2 mb-12 h-64 overflow-hidden relative">
              {/* Weight Value Selector */}
              <div className="flex-1 h-full overflow-y-auto no-scrollbar snap-y snap-mandatory text-center z-10 scroll-smooth">
                <div className="h-24" />
                {options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateWeight(opt, currentUnit)}
                    className={`w-full py-4 text-[22px] font-bold transition-all snap-center ${
                      currentValue === opt ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
                <div className="h-24" />
              </div>

              {/* Unit Selector */}
              <div className="flex-1 h-full overflow-y-auto no-scrollbar snap-y snap-mandatory text-center z-10 scroll-smooth">
                <div className="h-24" />
                {units.map((u) => (
                  <button
                    key={u}
                    onClick={() => updateWeight(currentValue, u)}
                    className={`w-full py-4 text-[22px] font-bold transition-all snap-center ${
                      currentUnit === u ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {u}
                  </button>
                ))}
                <div className="h-24" />
              </div>

              {/* Highlighting Overlay */}
              <div className="absolute inset-y-0 inset-x-0 pointer-events-none flex items-center justify-center gap-2">
                <div className="w-[45%] h-16 bg-white/10 rounded-xl" />
                <div className="w-[45%] h-16 bg-white/10 rounded-xl" />
              </div>
            </div>

            <div className="w-full space-y-3">
              <button
                onClick={onSave}
                className="w-full py-4 rounded-full bg-white text-zinc-900 font-bold text-[18px] hover:bg-emerald-50 transform active:scale-[0.98] transition-all shadow-lg"
              >
                Save
              </button>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-full text-zinc-400 font-bold text-[18px] hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function HeightModal({
  isOpen,
  onClose,
  value,
  onChange,
  onSave
}: {
  isOpen: boolean;
  onClose: () => void;
  value: string;
  onChange: (v: string) => void;
  onSave: () => void;
}) {
  const isCm = value.includes('cm');
  
  const cmOptions = Array.from({ length: 151 }, (_, i) => (i + 100).toString());
  const ftOptions = Array.from({ length: 6 }, (_, ft) => 
    Array.from({ length: 12 }, (_, inch) => `${ft + 3}' ${inch}"`)
  ).flat();

  const currentUnit = isCm ? 'cm' : 'ft/in';
  const currentValue = isCm ? value.replace(' cm', '') : value;

  const updateHeight = (newValue: string, newUnit: string) => {
    if (newUnit === 'cm') {
      onChange(`${newValue} cm`);
    } else {
      onChange(newValue);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-[550px] bg-[#1c1c1e] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl p-10 flex flex-col items-center"
          >
            <h3 className="text-[28px] font-bold text-white mb-10 tracking-tight">Height</h3>

            <div className="w-full flex items-center justify-center gap-2 mb-12 h-64 overflow-hidden relative">
              {/* Value Selector */}
              <div className="flex-1 h-full overflow-y-auto no-scrollbar snap-y snap-mandatory text-center z-10 scroll-smooth">
                <div className="h-24" />
                {(isCm ? cmOptions : ftOptions).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => updateHeight(opt, currentUnit)}
                    className={`w-full py-4 text-[22px] font-bold transition-all snap-center ${
                      currentValue === opt ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
                <div className="h-24" />
              </div>

              {/* Unit Selector */}
              <div className="flex-1 h-full overflow-y-auto no-scrollbar snap-y snap-mandatory text-center z-10 scroll-smooth">
                <div className="h-24" />
                {['ft/in', 'cm'].map((u) => (
                  <button
                    key={u}
                    onClick={() => {
                      // Attempt to keep value relatively consistent on unit switch if needed, 
                      // but here we just switch units for simplicity based on the list.
                      if (u === 'cm' && !isCm) {
                        updateHeight('170', 'cm');
                      } else if (u === 'ft/in' && isCm) {
                        updateHeight("5' 7\"", 'ft/in');
                      }
                    }}
                    className={`w-full py-4 text-[22px] font-bold transition-all snap-center ${
                      currentUnit === u ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {u}
                  </button>
                ))}
                <div className="h-24" />
              </div>

              {/* Highlighting Overlay */}
              <div className="absolute inset-y-0 inset-x-0 pointer-events-none flex items-center justify-center gap-2">
                <div className="w-[45%] h-16 bg-white/10 rounded-xl" />
                <div className="w-[45%] h-16 bg-white/10 rounded-xl" />
              </div>
            </div>

            <div className="w-full space-y-3">
              <button
                onClick={onSave}
                className="w-full py-4 rounded-full bg-white text-zinc-900 font-bold text-[18px] hover:bg-emerald-50 transform active:scale-[0.98] transition-all shadow-lg"
              >
                Save
              </button>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-full text-zinc-400 font-bold text-[18px] hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function BirthdateModal({
  isOpen,
  onClose,
  value,
  onChange,
  onSave
}: {
  isOpen: boolean;
  onClose: () => void;
  value: string;
  onChange: (v: string) => void;
  onSave: () => void;
}) {
  // Simple parsing of "Month Day, Year"
  const parts = value.split(/[ ,]+/);
  const currentMonth = parts[0] || "Jan";
  const currentDay = parts[1] || "1";
  const currentYear = parts[2] || "1990";

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const days = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
  const years = Array.from({ length: 100 }, (_, i) => (2024 - i).toString());

  const updateDate = (m: string, d: string, y: string) => {
    onChange(`${m} ${d}, ${y}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-[550px] bg-[#1c1c1e] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl p-10 flex flex-col items-center"
          >
            <h3 className="text-[28px] font-bold text-white mb-10 tracking-tight">Birthdate</h3>

            <div className="w-full flex items-center justify-center gap-2 mb-12 h-64 overflow-hidden relative">
              {/* Month Selector */}
              <div className="flex-1 h-full overflow-y-auto no-scrollbar snap-y snap-mandatory text-center z-10 scroll-smooth">
                <div className="h-24" /> {/* Top Spacer */}
                {months.map((m) => (
                  <button
                    key={m}
                    onClick={() => updateDate(m, currentDay, currentYear)}
                    className={`w-full py-4 text-[22px] font-bold transition-all snap-center ${
                      currentMonth === m ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {m}
                  </button>
                ))}
                <div className="h-24" /> {/* Bottom Spacer */}
              </div>

              {/* Day Selector */}
              <div className="flex-1 h-full overflow-y-auto no-scrollbar snap-y snap-mandatory text-center z-10 scroll-smooth">
                <div className="h-24" />
                {days.map((d) => (
                  <button
                    key={d}
                    onClick={() => updateDate(currentMonth, d, currentYear)}
                    className={`w-full py-4 text-[22px] font-bold transition-all snap-center ${
                      currentDay === d ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {d}
                  </button>
                ))}
                <div className="h-24" />
              </div>

              {/* Year Selector */}
              <div className="flex-1 h-full overflow-y-auto no-scrollbar snap-y snap-mandatory text-center z-10 scroll-smooth">
                <div className="h-24" />
                {years.map((y) => (
                  <button
                    key={y}
                    onClick={() => updateDate(currentMonth, currentDay, y)}
                    className={`w-full py-4 text-[22px] font-bold transition-all snap-center ${
                      currentYear === y ? 'text-white' : 'text-zinc-600'
                    }`}
                  >
                    {y}
                  </button>
                ))}
                <div className="h-24" />
              </div>

              {/* Highlighting Overlay (The gray boxes from the image) */}
              <div className="absolute inset-y-0 inset-x-0 pointer-events-none flex items-center justify-center gap-2">
                <div className="w-[30%] h-16 bg-white/10 rounded-xl" />
                <div className="w-[30%] h-16 bg-white/10 rounded-xl" />
                <div className="w-[30%] h-16 bg-white/10 rounded-xl" />
              </div>
            </div>

            <div className="w-full space-y-3">
              <button
                onClick={onSave}
                className="w-full py-4 rounded-full bg-white text-zinc-900 font-bold text-[18px] hover:bg-emerald-50 transform active:scale-[0.98] transition-all shadow-lg"
              >
                Save
              </button>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-full text-zinc-400 font-bold text-[18px] hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function GenderModal({
  isOpen,
  onClose,
  value,
  onChange,
  onSave
}: {
  isOpen: boolean;
  onClose: () => void;
  value: string;
  onChange: (v: string) => void;
  onSave: () => void;
}) {
  const options = [
    { label: 'Male (M)', value: 'Male' },
    { label: 'Female (F)', value: 'Female' },
    { label: 'Non-Binary (NB)', value: 'Non-Binary' },
    { label: 'Keep private', value: 'Keep private' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-[550px] bg-[#1c1c1e] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl p-10 flex flex-col items-center"
          >
            <h3 className="text-[28px] font-bold text-white mb-10 tracking-tight">Gender</h3>

            <div className="w-full space-y-3 mb-10">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => onChange(option.value)}
                  className={`w-full flex items-center justify-between p-6 rounded-3xl transition-all duration-300 border ${
                    value === option.value 
                      ? 'bg-indigo-500/10 border-indigo-500 shadow-lg shadow-indigo-500/10' 
                      : 'bg-black/40 border-white/5 hover:border-white/20'
                  }`}
                >
                  <span className={`text-[18px] font-bold ${value === option.value ? 'text-white' : 'text-zinc-300'}`}>
                    {option.label}
                  </span>
                  <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                    value === option.value ? 'border-indigo-500 bg-indigo-500' : 'border-zinc-700 bg-transparent'
                  }`}>
                    {value === option.value && <div className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />}
                  </div>
                </button>
              ))}
            </div>

            <div className="w-full space-y-3">
              <button
                onClick={onSave}
                className="w-full py-4 rounded-full bg-white text-zinc-900 font-bold text-[18px] hover:bg-emerald-50 transform active:scale-[0.98] transition-all shadow-lg"
              >
                Save
              </button>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-full text-zinc-400 font-bold text-[18px] hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function UsernameModal({ 
  isOpen, 
  onClose, 
  value, 
  onChange, 
  onSave 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  value: string; 
  onChange: (v: string) => void; 
  onSave: () => void;
}) {
  const isInvalid = value.trim().length === 0 || value.length > 14;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-[550px] bg-[#1c1c1e] rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl p-10 flex flex-col items-center"
          >
            <h3 className="text-[28px] font-bold text-white mb-3 tracking-tight">Username</h3>
            <p className="text-zinc-400 text-center text-[15px] mb-12 leading-relaxed px-4">
              This is your profile name and how you appear on the leaderboard
            </p>

            <div className="w-full relative mb-6">
              <div className={`p-6 rounded-3xl bg-black/40 border-2 transition-all group ${isInvalid ? 'border-rose-500/50' : 'border-white/10 focus-within:border-white/40'}`}>
                <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-2 px-1">
                  Username
                </label>
                <input
                  autoFocus
                  type="text"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="w-full bg-transparent text-[20px] font-bold text-white border-none focus:ring-0 p-1 placeholder:text-zinc-700"
                  placeholder="Enter username..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isInvalid) onSave();
                    if (e.key === 'Escape') onClose();
                  }}
                />
              </div>
              <p className={`mt-4 text-center text-[13px] font-medium transition-colors ${isInvalid ? 'text-rose-400' : 'text-zinc-500'}`}>
                Username cannot be empty and must not exceed 14 characters.
              </p>
            </div>

            <div className="w-full space-y-3 mt-4">
              <button
                disabled={isInvalid}
                onClick={onSave}
                className={`w-full py-4 rounded-full font-bold text-[18px] transition-all transform active:scale-[0.98] shadow-lg ${
                  isInvalid 
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-50' 
                    : 'bg-white text-zinc-900 hover:bg-emerald-50'
                }`}
              >
                Save
              </button>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-full text-zinc-400 font-bold text-[18px] hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function TimePickerModal({ isOpen, onClose, value, onSave }: any) {
  const [view, setView] = useState<'clock' | 'input'>('clock');
  const [localHour, setLocalHour] = useState(value.hour);
  const [localMinute, setLocalMinute] = useState(value.minute);
  const [localPeriod, setLocalPeriod] = useState(value.period);
  const [activeTab, setActiveTab] = useState<'hour' | 'minute'>('hour');

  const handleSave = () => {
    onSave({ hour: localHour, minute: localMinute, period: localPeriod });
  };

  const clockNumbers = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  const getHandRotation = () => {
    if (activeTab === 'hour') {
      return (localHour % 12) * 30;
    }
    return localMinute * 6;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-[800px] bg-white rounded-[1.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[500px]"
          >
            {/* Left Sidebar (Blue) */}
            <div className="w-full md:w-[280px] bg-[#0091ea] p-8 flex flex-col justify-center text-white">
              {view === 'clock' ? (
                <>
                  <div className="flex items-center justify-center gap-2 text-[64px] font-bold leading-tight">
                    <span 
                      className={`cursor-pointer transition-opacity ${activeTab === 'hour' ? 'opacity-100' : 'opacity-50'}`}
                      onClick={() => setActiveTab('hour')}
                    >
                      {localHour}
                    </span>
                    <span className="opacity-50">:</span>
                    <span 
                      className={`cursor-pointer transition-opacity ${activeTab === 'minute' ? 'opacity-100' : 'opacity-50'}`}
                      onClick={() => setActiveTab('minute')}
                    >
                      {localMinute < 10 ? `0${localMinute}` : localMinute}
                    </span>
                  </div>
                  <div className="flex flex-col items-center mt-6 gap-2 text-[20px] font-bold">
                    <button 
                      onClick={() => setLocalPeriod('AM')}
                      className={`transition-opacity ${localPeriod === 'AM' ? 'opacity-100 underline underline-offset-8' : 'opacity-40'}`}
                    >
                      AM
                    </button>
                    <button 
                      onClick={() => setLocalPeriod('PM')}
                      className={`transition-opacity ${localPeriod === 'PM' ? 'opacity-100 underline underline-offset-8' : 'opacity-40'}`}
                    >
                      PM
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="text-[44px] font-bold">Set time</div>
                </div>
              )}
            </div>

            {/* Right Section */}
            <div className="flex-1 bg-white p-6 flex flex-col text-[#333] relative">
              {view === 'clock' ? (
                <>
                  <div className="flex-1 flex items-center justify-center relative">
                    <div className="w-[300px] h-[300px] rounded-full bg-zinc-50 relative flex items-center justify-center">
                      {/* Clock Face Numbers */}
                      {clockNumbers.map((num, i) => {
                        const angle = (i * 30 - 90) * (Math.PI / 180);
                        const radius = 120;
                        const x = radius * Math.cos(angle);
                        const y = radius * Math.sin(angle);
                        
                        const isCurrent = activeTab === 'hour' ? localHour === num : (localMinute / 5 === (num === 12 ? 0 : num));

                        return (
                          <div 
                            key={num}
                            className={`absolute flex items-center justify-center w-10 h-10 text-[18px] font-semibold transition-colors cursor-pointer rounded-full z-10 ${
                              isCurrent ? 'text-white' : 'text-zinc-700 hover:bg-zinc-200'
                            }`}
                            style={{ 
                              transform: `translate(${x}px, ${y}px)`
                            }}
                            onClick={() => {
                              if (activeTab === 'hour') {
                                setLocalHour(num);
                                setActiveTab('minute');
                              } else {
                                setLocalMinute(num === 12 ? 0 : num * 5);
                              }
                            }}
                          >
                            {activeTab === 'hour' ? num : (num === 12 ? '00' : num * 5)}
                          </div>
                        );
                      })}

                      {/* Clock Hand */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#0091ea] relative">
                          <motion.div 
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-[#0091ea]"
                            style={{ height: '120px', originY: '100%' }}
                            animate={{ rotate: getHandRotation() }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          >
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0091ea]" />
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-4">
                    <button 
                      onClick={() => setView('input')}
                      className="p-3 bg-zinc-100 hover:bg-zinc-200 rounded-xl transition-colors"
                    >
                      <Keyboard className="w-6 h-6 text-zinc-600" />
                    </button>
                    <div className="flex items-center gap-6 font-bold text-[#0091ea] uppercase tracking-wider text-[14px]">
                      <button onClick={onClose} className="hover:bg-[#0091ea]/5 px-4 py-2 rounded-lg">Cancel</button>
                      <button onClick={handleSave} className="hover:bg-[#0091ea]/5 px-4 py-2 rounded-lg">OK</button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex-1 flex flex-col px-10 pt-10">
                    <h2 className="text-[18px] text-zinc-500 font-medium mb-10">Type in time</h2>
                    <div className="flex items-end gap-4">
                      <div className="flex flex-col gap-2">
                        <div className="relative group">
                          <input 
                            type="number"
                            value={localHour}
                            onChange={(e) => setLocalHour(Math.min(12, Math.max(1, parseInt(e.target.value) || 1)))}
                            className="w-24 h-20 bg-zinc-100 rounded-xl text-center text-[44px] font-bold text-zinc-900 border-b-4 border-[#0091ea] outline-none"
                          />
                        </div>
                        <span className="text-[14px] text-zinc-400 font-bold uppercase text-center">hour</span>
                      </div>
                      <span className="text-[44px] font-bold text-zinc-900 pb-8">:</span>
                      <div className="flex flex-col gap-2">
                        <div className="relative flex items-center">
                          <input 
                            type="text"
                            value={localMinute < 10 ? `0${localMinute}` : localMinute}
                            readOnly
                            className="w-24 h-20 bg-zinc-100 rounded-xl text-center text-[44px] font-bold text-zinc-900 border-b-4 border-transparent focus:border-[#0091ea] outline-none"
                          />
                          <div className="flex flex-col ml-2 gap-1">
                            <button 
                              onClick={() => setLocalMinute((prev) => (prev + 1) % 60)}
                              className="p-1 hover:bg-zinc-200 rounded-md text-zinc-500"
                            >
                              <ChevronUp className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => setLocalMinute((prev) => (prev - 1 + 60) % 60)}
                              className="p-1 hover:bg-zinc-200 rounded-md text-zinc-500"
                            >
                              <ChevronDown className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <span className="text-[14px] text-zinc-400 font-bold uppercase text-center">minute</span>
                      </div>
                      <div className="ml-8 mb-8 relative">
                        <select 
                          value={localPeriod}
                          onChange={(e) => setLocalPeriod(e.target.value)}
                          className="bg-zinc-100 pl-6 pr-12 py-4 rounded-xl text-[18px] font-bold text-zinc-900 outline-none appearance-none cursor-pointer hover:bg-zinc-200 transition-colors"
                        >
                          <option value="AM">AM</option>
                          <option value="PM">PM</option>
                        </select>
                        <ChevronDown className="w-5 h-5 text-zinc-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-4">
                    <button 
                      onClick={() => setView('clock')}
                      className="p-3 bg-zinc-100 hover:bg-zinc-200 rounded-xl transition-colors"
                    >
                      <Clock className="w-6 h-6 text-zinc-600" />
                    </button>
                    <div className="flex items-center gap-6 font-bold text-[#0091ea] uppercase tracking-wider text-[14px]">
                      <button onClick={onClose} className="hover:bg-[#0091ea]/5 px-4 py-2 rounded-lg">Cancel</button>
                      <button onClick={handleSave} className="hover:bg-[#0091ea]/5 px-4 py-2 rounded-lg">OK</button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function DatePickerModal({ isOpen, onClose, selectedDate, onSave }: any) {
  const [viewDate, setViewDate] = useState(new Date(selectedDate));
  const [localSelectedDate, setLocalSelectedDate] = useState(new Date(selectedDate));

  const years = [2024, 2025, 2026, 2027];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const prevMonth = () => {
    setViewDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const nextMonth = () => {
    setViewDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const isSelected = (day: number) => {
    return localSelectedDate.getDate() === day && 
           localSelectedDate.getMonth() === currentMonth && 
           localSelectedDate.getFullYear() === currentYear;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative w-full max-w-[800px] bg-white rounded-[1.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-[500px]"
          >
            {/* Left Sidebar (Blue) */}
            <div className="w-full md:w-[280px] bg-[#0091ea] p-8 flex flex-col text-white">
              <div className="text-[18px] font-medium opacity-80 mb-2">
                {localSelectedDate.getFullYear()}
              </div>
              <div className="text-[44px] font-bold leading-tight">
                {localSelectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </div>
            </div>

            {/* Right Calendar Section */}
            <div className="flex-1 bg-white p-6 flex flex-col text-[#333]">
              <div className="flex items-center justify-between mb-8 px-4">
                <div className="text-[18px] font-bold text-zinc-900">
                  {months[currentMonth]} {currentYear}
                </div>
                <div className="flex items-center gap-4">
                  <button onClick={prevMonth} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                    <ChevronLeft className="w-6 h-6 text-zinc-600" />
                  </button>
                  <button onClick={nextMonth} className="p-2 hover:bg-zinc-100 rounded-full transition-colors">
                    <ChevronRight className="w-6 h-6 text-zinc-600" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-y-1 text-center font-medium text-zinc-400 text-[13px] mb-4">
                {weekDays.map(d => <div key={d}>{d}</div>)}
              </div>

              <div className="grid grid-cols-7 gap-y-1 flex-1 overflow-y-auto">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const active = isSelected(day);
                  return (
                    <div key={day} className="flex items-center justify-center">
                      <button
                        onClick={() => setLocalSelectedDate(new Date(currentYear, currentMonth, day))}
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-[15px] font-semibold transition-all ${
                          active 
                            ? 'bg-[#0091ea] text-white shadow-md' 
                            : 'hover:bg-zinc-100 text-zinc-700'
                        }`}
                      >
                        {day}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-end gap-6 font-bold text-[#0091ea] uppercase tracking-wider text-[14px]">
                <button onClick={onClose} className="hover:bg-[#0091ea]/5 px-4 py-2 rounded-lg transition-colors">Cancel</button>
                <button onClick={() => onSave(localSelectedDate)} className="hover:bg-[#0091ea]/5 px-4 py-2 rounded-lg transition-colors">OK</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function RedeemCodeModal({ isOpen, onClose, value, onChange, onSave }: any) {
  const isInvalid = value.trim().length === 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-[500px] bg-[#1c1c1e] rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl p-10 flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-8 border border-indigo-500/10">
              <Ticket className="w-8 h-8" />
            </div>
            
            <h3 className="text-[24px] font-bold text-white mb-2 tracking-tight">Redeem Code</h3>
            <p className="text-zinc-500 text-[15px] mb-10 text-center">Enter your redemption code to claim rewards</p>

            <div className="w-full relative mb-12">
               <input
                 autoFocus
                 type="text"
                 placeholder="Enter code here"
                 value={value}
                 onChange={(e) => onChange(e.target.value)}
                 className="w-full bg-white/5 border-2 border-white/5 rounded-2xl px-6 py-5 text-[22px] font-mono font-bold text-white placeholder:text-zinc-600 focus:border-indigo-500 focus:bg-white/[0.08] transition-all outline-none tracking-wider uppercase"
               />
               {value && (
                 <button 
                   onClick={() => onChange('')}
                   className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-xl bg-white/5 text-zinc-400 hover:text-white transition-all active:scale-90"
                 >
                   <X className="w-5 h-5" />
                 </button>
               )}
            </div>

            <div className="w-full space-y-4">
              <button
                disabled={isInvalid}
                onClick={onSave}
                className={`w-full py-5 rounded-full font-bold text-[18px] transition-all transform active:scale-[0.98] shadow-lg ${
                  isInvalid 
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-50' 
                    : 'bg-white text-zinc-900 hover:bg-emerald-50 active:translate-y-0.5'
                }`}
              >
                Redeem
              </button>
              <button
                onClick={onClose}
                className="w-full py-4 rounded-full text-zinc-400 font-bold text-[18px] hover:text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const Weight = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 18c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const AccessibilityIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="16" cy="4" r="1" />
    <path d="m18 19 1-7-6 1" />
    <path d="m5 8 3-3 5.5 3-2 3.5" />
    <path d="M4 19c1.5-1.5 2.5-1.5 4-3l2-1.5" />
    <path d="M15 13c-3-2-4.5-2.5-7-1.5" />
    <path d="m7 21 2-2 3-1" />
  </svg>
);

const LockIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export function ProfileScreen({ 
  username, 
  profilePhoto, 
  gender,
  birthdate,
  height,
  weight,
  onNavigate 
}: { 
  username: string;
  profilePhoto: string;
  gender: string;
  birthdate: string;
  height: string;
  weight: string;
  onNavigate: (s: any) => void;
}) {
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'favorites'>('history');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full flex bg-[#0c0c0e] overflow-hidden select-none relative font-sans text-white h-screen"
    >
      {/* Sidebar Layout */}
      <div className="w-[320px] bg-[#121214] flex flex-col h-full border-r border-white/5 relative z-10 shrink-0 pb-[80px]">
        <div className="flex flex-col items-center pt-20 pb-8 border-b border-white/5 relative">
          <button 
            onClick={() => onNavigate('settings')}
            className={`absolute top-8 right-6 p-2.5 rounded-full transition-colors focus:outline-none group bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10`}
          >
            <SettingsIcon className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
          </button>
          <div className="w-24 h-24 rounded-full bg-[#5b52ff]/20 mb-4 overflow-hidden outline outline-2 outline-offset-4 outline-zinc-800 flex items-center justify-center bg-gradient-to-br from-indigo-500/20 to-purple-600/20">
            {profilePhoto ? (
              <img
                src={profilePhoto}
                alt={username}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="text-white text-3xl font-impact leading-none">
                {username.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          <h2 className="text-xl font-bold text-white mb-2 tracking-wide">
            {username}
          </h2>
          <div className="bg-white/10 rounded-full px-4 py-1.5 flex items-center gap-1.5 text-xs text-zinc-300">
            <span className="text-zinc-400 font-medium">#</span> Burning Fat
            <div className="w-[18px] h-[18px] rounded-full bg-[#5b52ff] text-white flex items-center justify-center text-[10px] font-bold ml-1 drop-shadow-md">
              2
            </div>
          </div>
        </div>

        <div className="px-6 py-8 flex-1 overflow-y-auto flex flex-col">
          <div className="bg-[#18181b] rounded-2xl p-5 border border-white/5 mb-8 shadow-md shrink-0">
            <h3 className="text-white font-bold mb-5 text-[15px] tracking-wide">
              Upgrade to Kinetic Pro
            </h3>
            <ul className="space-y-3.5 mb-6">
              <li className="flex items-center gap-3 text-[13px] text-zinc-300 font-medium">
                <MapPin className="w-4 h-4 text-zinc-500" /> AI Personalized
                Coaching
              </li>
              <li className="flex items-center gap-3 text-[13px] text-zinc-300 font-medium">
                <Activity className="w-4 h-4 text-zinc-500" /> Smart Adaptive
                Plans
              </li>
              <li className="flex items-center gap-3 text-[13px] text-zinc-300 font-medium">
                <PlayCircle className="w-4 h-4 text-zinc-500" /> Exclusive
                Masterclasses
              </li>
              <li className="flex items-center gap-3 text-[13px] text-zinc-300 font-medium">
                <BarChart2 className="w-4 h-4 text-zinc-500" /> Advanced
                Performance Analytics
              </li>
            </ul>
            <button className="w-full bg-[#ef4444] text-white font-bold tracking-widest text-xs py-3.5 rounded-full hover:bg-red-500 transition-colors shadow-lg focus:outline-none">
              JOIN NOW
            </button>
          </div>

          <nav className="space-y-2 mt-auto pb-4 shrink-0">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-[14px] font-semibold transition-colors focus:outline-none ${activeTab === 'overview' ? 'bg-[#1e1e24] text-white shadow-inner' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
              <LayoutGrid className="w-5 h-5" /> Overview
            </button>
            <button 
              onClick={() => setActiveTab('history')}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-[14px] font-semibold transition-colors focus:outline-none ${activeTab === 'history' ? 'bg-[#1e1e24] text-white shadow-inner' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
              <History className="w-5 h-5" /> Training History
            </button>
            <button className="w-full flex items-center gap-4 px-5 py-4 text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl text-[14px] font-medium transition-colors focus:outline-none">
              <Dumbbell className="w-5 h-5" /> My Equipment
            </button>
            <button 
              onClick={() => setActiveTab('favorites')}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl text-[14px] font-semibold transition-colors focus:outline-none ${activeTab === 'favorites' ? 'bg-[#1e1e24] text-white shadow-inner' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
              <Heart className="w-5 h-5" /> My Favorites
            </button>
          </nav>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex-1 bg-[#0c0c0e] flex flex-col h-full overflow-y-auto relative">
         <AnimatePresence mode="wait">
            {activeTab === 'overview' && <ProfileOverview key="overview" />}
            {activeTab === 'history' && <ProfileHistory key="history" />}
            {activeTab === 'favorites' && <ProfileFavorites key="favorites" />}
         </AnimatePresence>
         {/* Explicit spacer to fix WebKit padding-bottom ignorance on scroll containers */}
         <div className="h-[120px] shrink-0 w-full" />
      </div>

      {/* Global Bottom Navigation (Matches the main screen but adjusted contextually for Profile full width overlay) */}
      <footer className="absolute bottom-0 left-0 w-full h-[80px] px-12 flex justify-between items-center bg-[#09090b] border-t border-white/5 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <div className="w-[100px]"></div> {/* left spacer */}
        <nav className="absolute left-1/2 -translate-x-1/2 flex items-center gap-[70px]">
          <button
            onClick={() => onNavigate("selection")}
            className="flex flex-col items-center gap-[7px] text-zinc-500 hover:text-zinc-300 transition-colors focus:outline-none"
          >
            <Home className="w-[22px] h-[22px]" strokeWidth={2} />
            <span className="text-[11px] font-semibold tracking-wide">
              Home
            </span>
          </button>
          <button className="flex flex-col items-center gap-[7px] text-zinc-500 hover:text-zinc-300 transition-colors focus:outline-none">
            <PlayCircle className="w-[22px] h-[22px]" strokeWidth={2} />
            <span className="text-[11px] font-semibold tracking-wide">
              Courses
            </span>
          </button>
          <button
            onClick={() => onNavigate("selection")}
            className="flex flex-col items-center gap-[7px] text-zinc-500 hover:text-zinc-300 transition-colors focus:outline-none"
          >
            <Zap className="w-[22px] h-[22px]" strokeWidth={2} />
            <span className="text-[11px] font-semibold tracking-wide">
              Workout
            </span>
          </button>
          <button className="flex flex-col items-center gap-[7px] text-zinc-500 hover:text-zinc-300 transition-colors focus:outline-none">
            <LayoutGrid className="w-[22px] h-[22px]" strokeWidth={2} />
            <span className="text-[11px] font-semibold tracking-wide">
              Plans
            </span>
          </button>
          <button className="flex flex-col items-center gap-[7px] text-white transition-colors drop-shadow-md focus:outline-none">
            <User
              className="w-[22px] h-[22px] fill-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
              strokeWidth={2}
            />
            <span className="text-[11px] font-semibold tracking-wide">
              Profile
            </span>
          </button>
        </nav>
        <div className="flex items-center gap-7">
          <button className="text-zinc-500 hover:text-white transition-colors focus:outline-none">
            <Headphones className="w-5 h-5" strokeWidth={2} />
          </button>
          <button className="text-zinc-500 hover:text-white transition-colors focus:outline-none">
            <MessageSquare className="w-5 h-5" strokeWidth={2} />
          </button>
          <button className="text-zinc-500 hover:text-white transition-colors focus:outline-none">
            <Bell className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>
      </footer>
    </motion.div>
  );
}
