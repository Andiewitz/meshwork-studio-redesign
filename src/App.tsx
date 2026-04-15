import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Package,
  Activity,
  Users,
  Settings,
  HelpCircle,
  Radio,
  Bell,
  Search,
  LayoutGrid,
  List
} from "lucide-react";

const sidebarVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    }
  }
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.2, ease: "easeIn" } }
};

const MOCK_PROJECTS = [
  {
    id: 1,
    title: "Vertex_Engine_V4",
    status: "Live",
    updated: "12m ago",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNAQ0IJvs-cTpqW1SGHAp7GW88rhhcOGFhqdy9qwSjNId142uyR6F8yg0NgXscbBorF5jk_87Hb1z1EWpyFX9DEtmjd-8FubCRIo6iWAudXFhVVgp_xVdXw3NTHC_hTJj14b4-pAtoer8f0nkZNYQQwTo5hwf7TKGq-VdT9ZyHTuz2q-ZjeqV_ZOPncEdZDg7ZKQB1tFG5bAuaPkcz1EJAy-Ax0tjQmN3iP8NJnMRdPWX0dHHHJfVPiw1LCmvGsEqWXa3IZRqZE4yq"
  },
  {
    id: 2,
    title: "Neural_Mesh_Identity",
    status: "Idle",
    updated: "4h ago",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxKeaaD5bHyoHgNFXPTbmPyH-BByNMgUk5-OxALzML6Zq_sMmud-alsIcKCazBaTIKA0vB1PyDwHStr2QifxtO9jryhPrA7GdUDcbgOMxye8X2MON_1WwdcI-SEiIkRrMnHqY-R-fEEaZDsFkO5IBIaaLukUbGyqx3ts0PJVDoWNPvShWxorQddWLFodRGD2JEqpjEo6ymPehg54p1ZaKGt3b5NH4iRrXv6pkw8mvMVzneEvUctRXvoiZjzm2uJOfbpRMMeZpjt9n4"
  },
  {
    id: 3,
    title: "Quantum_Core_Alpha",
    status: "Review",
    updated: "1d ago",
    image: "https://picsum.photos/seed/quantum/800/600"
  },
  {
    id: 4,
    title: "Stellar_Gateway_UI",
    status: "Live",
    updated: "2d ago",
    image: "https://picsum.photos/seed/stellar/800/600"
  }
];

const MeshworkLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M6 6L18 6M6 6L12 18M18 6L12 18" stroke="currentColor" strokeWidth="2.5" />
    <rect x="3" y="3" width="6" height="6" fill="#FF5500" />
    <rect x="15" y="3" width="6" height="6" fill="currentColor" />
    <rect x="9" y="15" width="6" height="6" fill="currentColor" />
  </svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary/30 selection:text-primary min-h-screen antialiased flex cursor-figma">
      {/* Sidebar */}
      <motion.aside
        initial="hidden"
        animate="visible"
        variants={sidebarVariants}
        className="fixed left-0 top-0 h-full w-20 z-50 bg-[#000000] flex flex-col items-center py-8 gap-8 border-r border-[#494847]/15 font-body text-xs tracking-tight"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <div className="w-10 h-10 bg-surface-container-highest flex items-center justify-center rounded-lg">
            <MeshworkLogo className="text-white w-6 h-6" />
          </div>
        </motion.div>
        <nav className="flex flex-col items-center gap-6 flex-1">
          <motion.button variants={itemVariants} onClick={() => setActiveTab('overview')} className={`transition-transform duration-150 active:scale-90 cursor-figma-pointer ${activeTab === 'overview' ? 'text-[#FF5500] drop-shadow-[0_0_4px_rgba(255,85,0,0.4)]' : 'text-[#777575] hover:bg-[#131313] hover:text-white p-2 rounded'}`} title="Overview">
            <LayoutDashboard className={`w-5 h-5 ${activeTab === 'overview' ? 'fill-current' : ''}`} />
          </motion.button>
          <motion.button variants={itemVariants} onClick={() => setActiveTab('projects')} className={`transition-transform duration-150 active:scale-90 cursor-figma-pointer ${activeTab === 'projects' ? 'text-[#FF5500] drop-shadow-[0_0_4px_rgba(255,85,0,0.4)]' : 'text-[#777575] hover:bg-[#131313] hover:text-white p-2 rounded'}`} title="Projects">
            <Package className={`w-5 h-5 ${activeTab === 'projects' ? 'fill-current' : ''}`} />
          </motion.button>
          <motion.a variants={itemVariants} href="#" className="text-[#777575] hover:bg-[#131313] hover:text-white p-2 rounded transition-colors duration-300 cursor-figma-pointer" title="Timelines">
            <Activity className="w-5 h-5" />
          </motion.a>
          <motion.a variants={itemVariants} href="#" className="text-[#777575] hover:bg-[#131313] hover:text-white p-2 rounded transition-colors duration-300 cursor-figma-pointer" title="Team">
            <Users className="w-5 h-5" />
          </motion.a>
          <motion.a variants={itemVariants} href="#" className="text-[#777575] hover:bg-[#131313] hover:text-white p-2 rounded transition-colors duration-300 cursor-figma-pointer" title="Settings">
            <Settings className="w-5 h-5" />
          </motion.a>
        </nav>
        <div className="flex flex-col items-center gap-6 mt-auto">
          <motion.a variants={itemVariants} href="#" className="text-[#777575] hover:text-white transition-colors cursor-figma-pointer">
            <HelpCircle className="w-5 h-5" />
          </motion.a>
          <motion.a variants={itemVariants} href="#" className="text-[#777575] hover:text-white transition-colors cursor-figma-pointer">
            <Radio className="w-5 h-5" />
          </motion.a>
          <motion.div variants={itemVariants} className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high border border-outline-variant/20">
            <img alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-JTdi7K7guBlCoOvJJUVsjo1JHj0Ok51Bw9bfewYZRrdCNKm96Vq8Esf03yMGfFjz-Nx1o88diz_-CgrcFlaEuF133QGW6enP8CTOPkZJl0ySRO6ZMe-AtabFmhTdW3EhkAYHkBTt7E6x4Inv5fP6wfSJwJOdn4hFT-PbOCoTdUy5TodHgkAX8Y2V5W259KvjJ4pWnlGmcbEbhGUHJAAa1jiqDuRbbhBIC38ALVGuHswMP4FGj74VLcVH-mj5E5IbO9VuDZn8Vzhf" />
          </motion.div>
        </div>
      </motion.aside>

      {/* Top Navigation Bar */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="fixed top-0 left-20 right-0 z-40 bg-neutral-950/60 backdrop-blur-xl flex justify-between items-center px-10 py-4"
      >
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-extrabold tracking-tighter text-white font-headline">Meshwork Studio</h1>
          <span className="bg-black text-white text-[10px] font-headline font-bold px-3 py-1 rounded-full border border-white tracking-widest uppercase">Beta</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <button className="text-[#E5E2E1] hover:text-white transition-colors duration-300 cursor-figma-pointer">
              <Bell className="w-5 h-5" />
            </button>
            <button className="text-[#E5E2E1] hover:text-white transition-colors duration-300 cursor-figma-pointer">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Main Content Canvas */}
      <main className="pl-20 pt-16 min-h-screen technical-gradient w-full">
        <div className="max-w-[1400px] mx-auto px-12 py-20">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' ? (
              <motion.div
                key="overview"
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={containerVariants}
                className="w-full"
              >
                {/* Hero Section */}
              <motion.section variants={fadeUpVariants} className="flex flex-col items-center text-center mb-32">
                <h2 className="text-6xl md:text-7xl font-extrabold font-headline tracking-tighter text-white mb-12">
                  Good Evening, Andrei.
                </h2>
                {/* Command Bar */}
                <div className="w-full max-w-2xl relative group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Search className="w-5 h-5 text-outline/50" />
                  </div>
                  <input
                    className="w-full bg-surface-container-low/30 border border-outline-variant/20 py-4 pl-12 pr-16 text-base font-body text-on-surface placeholder:text-outline/50 focus:outline-none focus:border-[#FF5500]/50 transition-all duration-300 backdrop-blur-md rounded-lg"
                    placeholder="Search blueprints, assets, or run a command..."
                    type="text"
                  />
                  <div className="absolute inset-y-0 right-4 flex items-center gap-2">
                    <kbd className="px-2 py-1 bg-surface-container-high text-[10px] text-outline border border-outline-variant/30 rounded font-body">⌘ K</kbd>
                  </div>
                </div>
                {/* Primary Action */}
                <div className="mt-12">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#FF6B35] text-[#4A1200] font-headline font-bold px-10 py-4 rounded transition-shadow duration-300 shadow-[0_0_30px_rgba(255,107,53,0.3)] hover:shadow-[0_0_40px_rgba(255,107,53,0.5)] cursor-figma-pointer"
                  >
                    NEW WORKSPACE
                  </motion.button>
                </div>
              </motion.section>

              {/* Dashboard Content */}
              <div className="w-full max-w-5xl mx-auto">
                {/* Recent Projects Section */}
                <motion.section variants={containerVariants} className="w-full">
                  <motion.div variants={fadeUpVariants} className="flex items-center justify-between mb-10">
                    <h3 className="text-xs font-bold font-headline tracking-[0.2em] uppercase text-outline">Recent Projects</h3>
                    <button onClick={() => setActiveTab('projects')} className="text-[10px] font-headline tracking-widest text-primary hover:underline underline-offset-4 uppercase cursor-figma-pointer">View Archive</button>
                  </motion.div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {MOCK_PROJECTS.slice(0, 2).map(project => (
                      <motion.div
                        key={project.id}
                        variants={fadeUpVariants}
                        whileHover={{ y: -4 }}
                        className="group bg-surface-container-low hover:bg-surface-container-high transition-colors duration-300 p-1 rounded-lg cursor-figma-pointer flex flex-col"
                      >
                        <div className="aspect-video mb-4 overflow-hidden rounded-sm relative">
                          <img alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" src={project.image} />
                          <div className="absolute top-4 right-4">
                            <span className={`${project.status === 'Live' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-surface-container-highest/80 text-outline border-outline-variant/20'} text-[10px] font-headline font-bold px-3 py-1 rounded-full backdrop-blur-md border tracking-widest uppercase`}>{project.status}</span>
                          </div>
                        </div>
                        <div className="px-5 pb-6 flex-1 flex flex-col justify-between">
                          <h4 className="text-lg font-headline font-semibold text-white mb-4">{project.title}</h4>
                          <div className="flex items-center justify-between mt-auto">
                            <span className="text-[10px] text-outline font-label tracking-tight uppercase">Last edited {project.updated}</span>
                            <div className="flex gap-2">
                              <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'Live' ? 'bg-primary/40' : 'bg-outline-variant'}`}></span>
                              <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              </div>
            </motion.div>
          ) : activeTab === 'projects' ? (
            <motion.div
              key="projects"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={containerVariants}
              className="w-full max-w-5xl mx-auto"
            >
              <motion.div variants={fadeUpVariants} className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-extrabold tracking-tighter text-white font-headline uppercase">All Projects</h2>
                <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-lg border border-outline-variant/10">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded cursor-figma-pointer transition-colors ${viewMode === 'grid' ? 'bg-surface-container-high text-white' : 'text-[#777575] hover:text-white'}`}><LayoutGrid className="w-4 h-4" /></button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded cursor-figma-pointer transition-colors ${viewMode === 'list' ? 'bg-surface-container-high text-white' : 'text-[#777575] hover:text-white'}`}><List className="w-4 h-4" /></button>
                </div>
              </motion.div>
              
              <AnimatePresence mode="wait">
                {viewMode === 'grid' ? (
                  <motion.div
                    key="grid"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={containerVariants}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10"
                  >
                    {MOCK_PROJECTS.map(project => (
                      <motion.div
                        key={project.id}
                        variants={fadeUpVariants}
                        whileHover={{ y: -4 }}
                        className="group bg-surface-container-low hover:bg-surface-container-high transition-colors duration-300 p-1 rounded-lg cursor-figma-pointer flex flex-col"
                      >
                      <div className="aspect-video mb-4 overflow-hidden rounded-sm relative">
                        <img alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" src={project.image} />
                        <div className="absolute top-4 right-4">
                          <span className={`${project.status === 'Live' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-surface-container-highest/80 text-outline border-outline-variant/20'} text-[10px] font-headline font-bold px-3 py-1 rounded-full backdrop-blur-md border tracking-widest uppercase`}>{project.status}</span>
                        </div>
                      </div>
                      <div className="px-5 pb-6 flex-1 flex flex-col justify-between">
                        <h4 className="text-lg font-headline font-semibold text-white mb-4">{project.title}</h4>
                        <div className="flex items-center justify-between mt-auto">
                          <span className="text-[10px] text-outline font-label tracking-tight uppercase">Last edited {project.updated}</span>
                          <div className="flex gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'Live' ? 'bg-primary/40' : 'bg-outline-variant'}`}></span>
                            <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="list"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={containerVariants}
                  className="flex flex-col gap-4"
                >
                  {MOCK_PROJECTS.map(project => (
                    <motion.div
                      key={project.id}
                      variants={fadeUpVariants}
                      whileHover={{ x: 4 }}
                      className="group bg-surface-container-low hover:bg-surface-container-high transition-all duration-300 p-3 rounded-lg cursor-figma-pointer flex items-center gap-6 border border-transparent hover:border-outline-variant/10"
                    >
                      <div className="w-32 aspect-video overflow-hidden rounded-sm relative shrink-0">
                        <img alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src={project.image} />
                      </div>
                      <div className="flex-1 flex items-center justify-between">
                        <div>
                          <h4 className="text-lg font-headline font-semibold text-white mb-1">{project.title}</h4>
                          <span className="text-[10px] text-outline font-label tracking-tight uppercase">Last edited {project.updated}</span>
                        </div>
                        <div className="flex items-center gap-8">
                          <span className={`${project.status === 'Live' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-surface-container-highest/80 text-outline border-outline-variant/20'} text-[10px] font-headline font-bold px-3 py-1 rounded-full border tracking-widest uppercase`}>{project.status}</span>
                          <div className="flex gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${project.status === 'Live' ? 'bg-primary/40' : 'bg-outline-variant'}`}></span>
                            <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
              </AnimatePresence>
            </motion.div>
          ) : null}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
