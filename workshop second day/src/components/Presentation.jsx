import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Download, 
  Maximize2, 
  X, 
  CheckCircle2, 
  Building2, 
  Tv, 
  Mic, 
  Sliders, 
  Users, 
  TrendingUp, 
  Coins, 
  Sparkles,
  Layers,
  LayoutGrid,
  Volume2,
  Sun,
  ShieldCheck,
  DollarSign,
  PieChart,
  Target,
  BarChart3
} from 'lucide-react';

export default function Presentation({ onClose }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Cover
    {
      id: 'cover',
      type: 'dark',
      content: (
        <div className="flex flex-col items-center justify-center text-center h-full px-6 text-white bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 rounded-3xl p-12 border border-emerald-500/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -z-0"></div>
          
          <img 
            src="/images/hikma_hub_logo.png" 
            alt="Hikma Hub Logo" 
            className="h-24 w-auto mb-4 bg-white/95 p-3 rounded-2xl shadow-xl hover:scale-105 transition-transform" 
          />

          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-amber-400 font-semibold text-xs mb-4 tracking-wide">
            <Sparkles className="w-3.5 h-3.5" /> ARCHITECTURAL CONCEPT & FINANCIAL ROI MODEL
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 text-white">
            HIKMA HUB
          </h1>
          <p className="text-xl md:text-2xl font-bold text-amber-400 max-w-3xl mb-8 leading-relaxed">
            Building a Self-Sustaining Islamic Education Ecosystem
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-emerald-100/80 text-sm md:text-base max-w-2xl bg-emerald-950/60 p-4 rounded-xl border border-emerald-500/20 mb-8 backdrop-blur-sm">
            <span>• Scaling Impact, Not Just Size</span>
            <span>• Studio Program & Area Statement</span>
            <span>• Funding Required: ₹20 Lakhs</span>
          </div>
          <p className="text-emerald-300/60 text-xs tracking-widest uppercase font-semibold">
            Use Left / Right Arrow Keys or Buttons to Navigate Slides
          </p>
        </div>
      )
    },

    // Slide 2: Where We Are Today
    {
      id: 'baseline',
      title: '1. Where We Are Today — Baseline Metrics',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur shadow-lg">
            <div className="flex items-center gap-3 mb-4 text-emerald-400 font-bold text-lg">
              <Users className="w-5 h-5" /> Current Academic Foundation
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <span className="text-slate-300">Courses Offered</span>
                <span className="text-2xl font-bold text-amber-400">6</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <span className="text-slate-300">Enrolled Students</span>
                <span className="text-2xl font-bold text-emerald-400">2,000+</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <span className="text-slate-300">Dedicated Teachers</span>
                <span className="text-2xl font-bold text-white">10</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <span className="text-slate-300">Part-time Support Staff</span>
                <span className="text-2xl font-bold text-slate-300">6</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <span className="text-slate-300">Monthly Operating Expense</span>
                <span className="text-xl font-bold text-emerald-400">~₹50,000</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur shadow-lg">
            <div className="flex items-center gap-3 mb-4 text-amber-400 font-bold text-lg">
              <TrendingUp className="w-5 h-5" /> Community Reach & Engagement
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-emerald-950/40 border border-emerald-500/20 rounded-xl">
                <div className="text-3xl font-extrabold text-white mb-1">1,107</div>
                <div className="text-sm text-emerald-300">WhatsApp Channel Members</div>
              </div>
              <div className="p-4 bg-emerald-950/40 border border-emerald-500/20 rounded-xl">
                <div className="text-3xl font-extrabold text-white mb-1">3,331</div>
                <div className="text-sm text-emerald-300">WhatsApp Community Members</div>
              </div>
              <div className="p-4 bg-slate-800/40 border border-slate-700/50 rounded-xl">
                <div className="text-sm font-semibold text-slate-200">High Trust Foundation</div>
                <div className="text-xs text-slate-400 mt-1">Strong student retention & active engagement across all whatsapp groups. Ready to amplify reach through a dedicated media studio.</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 3: Our Vision & Challenges
    {
      id: 'vision_challenges',
      title: '2. Vision & Current Bottlenecks',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-emerald-950 to-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold text-amber-400 mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5" /> Our Vision
            </h3>
            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
              We are building an Islamic learning ecosystem where Academics, Administration, Media, and Technology work together to become self-sustaining in 20 months:
            </p>
            <div className="space-y-3">
              {[
                'Teachers are fairly paid',
                'Operations are fully self-funded',
                'Studio runs continuously',
                'Future expansion is financed by the system itself'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-emerald-900/30 rounded-xl border border-emerald-500/20 text-emerald-100 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-bold text-rose-400 mb-3">Current Bottlenecks</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700">
                <div className="font-bold text-slate-100 text-base mb-1">1. Limited Visibility</div>
                <div className="text-xs text-slate-400">Without consistent video and digital media production, our reach remains strictly localized.</div>
              </div>
              <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700">
                <div className="font-bold text-slate-100 text-base mb-1">2. Manual Operations</div>
                <div className="text-xs text-slate-400">Administration consumes valuable teacher time instead of focusing on teaching and research.</div>
              </div>
              <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700">
                <div className="font-bold text-slate-100 text-base mb-1">3. Limited Content Production</div>
                <div className="text-xs text-slate-400">Without a dedicated professional studio, content quality and publishing frequency stay low.</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 4: 3 Pillars of Transformation
    {
      id: 'growth_strategy',
      title: '3. Growth Strategy — 3 Pillars of Transformation',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/80 border-2 border-emerald-500/40 rounded-2xl p-6 hover:border-emerald-400 transition-all shadow-xl">
            <div className="text-xs font-bold text-emerald-400 tracking-wider uppercase mb-2">Pillar 1</div>
            <h3 className="text-lg font-bold text-white mb-2">Social Media & Website</h3>
            <p className="text-xs text-slate-400 mb-4">Build a strong digital presence to expand reach and create impact.</p>
            <div className="space-y-2 text-sm text-slate-200">
              <div className="p-2.5 bg-emerald-950/50 rounded-lg border border-emerald-500/20">⚡ 5x More Visibility</div>
              <div className="p-2.5 bg-emerald-950/50 rounded-lg border border-emerald-500/20">⚡ 5x More Dawah Opportunities</div>
              <div className="p-2.5 bg-emerald-950/50 rounded-lg border border-emerald-500/20">⚡ Direct Digital Channel</div>
            </div>
          </div>

          <div className="bg-slate-900/80 border-2 border-amber-500/40 rounded-2xl p-6 hover:border-amber-400 transition-all shadow-xl">
            <div className="text-xs font-bold text-amber-400 tracking-wider uppercase mb-2">Pillar 2</div>
            <h3 className="text-lg font-bold text-white mb-2">Hikma Hub App</h3>
            <p className="text-xs text-slate-400 mb-4">Digital Academics, Administration & Governance.</p>
            <div className="space-y-2 text-sm text-slate-200">
              <div className="p-2.5 bg-amber-950/40 rounded-lg border border-amber-500/20">🚀 10 Teachers (Same Team)</div>
              <div className="p-2.5 bg-amber-950/40 rounded-lg border border-amber-500/20">🚀 3x Productivity via LMS</div>
              <div className="p-2.5 bg-amber-950/40 rounded-lg border border-amber-500/20">🚀 2,000 → 6,000+ Students</div>
            </div>
          </div>

          <div className="bg-slate-900/80 border-2 border-emerald-500/40 rounded-2xl p-6 hover:border-emerald-400 transition-all shadow-xl">
            <div className="text-xs font-bold text-emerald-400 tracking-wider uppercase mb-2">Pillar 3</div>
            <h3 className="text-lg font-bold text-white mb-2">Professional Studio</h3>
            <p className="text-xs text-slate-400 mb-4">High-quality content that inspires, educates & engages.</p>
            <div className="space-y-2 text-sm text-slate-200">
              <div className="p-2.5 bg-emerald-950/50 rounded-lg border border-emerald-500/20">🎬 Professional Production</div>
              <div className="p-2.5 bg-emerald-950/50 rounded-lg border border-emerald-500/20">🎬 3x Better Content Quality</div>
              <div className="p-2.5 bg-emerald-950/50 rounded-lg border border-emerald-500/20">🎬 3x Higher Student Engagement</div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 5: Studio Mood Board
    {
      id: 'mood_board',
      title: '4. Studio Architectural Mood Board & Materiality',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 space-y-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
              <h3 className="text-lg font-bold text-emerald-400 mb-2">Design Philosophy</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Combining traditional Islamic geometric patterns (Mashrabiya) with warm acoustic timber slats and brushed brass highlights to evoke spiritual peace and broadcast excellence.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">Color Palette & Textures</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-emerald-950 border border-emerald-500/30 text-emerald-300">
                  Deep Emerald (#064e3b)
                </div>
                <div className="p-2.5 rounded-lg bg-amber-900/40 border border-amber-500/30 text-amber-300">
                  Brushed Gold (#d97706)
                </div>
                <div className="p-2.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300">
                  Light Oak Wood Slats
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400">
                  Charcoal Acoustic Felt
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/30 shadow-2xl group">
              <img 
                src="/images/mood_board.jpg" 
                alt="Studio Mood Board" 
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-4">
                <div className="text-sm font-bold text-white">Architectural Materiality & Palette</div>
                <div className="text-xs text-emerald-300">Oak Wood • Emerald Green • Brass Metal • Acoustic Felt</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 6: Area Statement
    {
      id: 'area_statement',
      title: '5. Studio Area Statement & Space Allocation',
      content: (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border border-emerald-500/30 p-4 rounded-xl flex justify-between items-center">
            <div>
              <div className="text-xs text-amber-400 font-bold uppercase">Total Studio Layout Area</div>
              <div className="text-2xl font-extrabold text-white">1,200 SQ.FT. (111 SQ.M.)</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-400">Simultaneous Capacity</div>
              <div className="text-lg font-bold text-emerald-400">Up to 15 Persons</div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/90 shadow-xl">
            <table className="w-full text-left text-xs md:text-sm text-slate-300">
              <thead className="bg-emerald-950 text-amber-400 font-bold uppercase tracking-wider text-xs border-b border-emerald-800/40">
                <tr>
                  <th className="p-3">Space Name</th>
                  <th className="p-3">Area (sq.ft.)</th>
                  <th className="p-3">Share (%)</th>
                  <th className="p-3">Primary Architectural Function</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                <tr className="hover:bg-slate-800/50">
                  <td className="p-3 font-semibold text-white">1. Main Recording Studio</td>
                  <td className="p-3 text-emerald-400 font-bold">450 sq.ft.</td>
                  <td className="p-3 text-amber-400">37.5%</td>
                  <td className="p-3 text-slate-400">Multi-cam video shoots, lectures, green screen background</td>
                </tr>
                <tr className="hover:bg-slate-800/50">
                  <td className="p-3 font-semibold text-white">2. Editing & Control Center</td>
                  <td className="p-3 text-emerald-400 font-bold">250 sq.ft.</td>
                  <td className="p-3 text-amber-400">20.8%</td>
                  <td className="p-3 text-slate-400">Post-production, video switching, audio mixing, NAS storage</td>
                </tr>
                <tr className="hover:bg-slate-800/50">
                  <td className="p-3 font-semibold text-white">3. Audio / Podcast Booth</td>
                  <td className="p-3 text-emerald-400 font-bold">100 sq.ft.</td>
                  <td className="p-3 text-amber-400">8.3%</td>
                  <td className="p-3 text-slate-400">Voiceovers, Quran recitations, podcast interviews</td>
                </tr>
                <tr className="hover:bg-slate-800/50">
                  <td className="p-3 font-semibold text-white">4. Green Room & Lounge</td>
                  <td className="p-3 text-emerald-400 font-bold">200 sq.ft.</td>
                  <td className="p-3 text-amber-400">16.7%</td>
                  <td className="p-3 text-slate-400">Guest prep, scholar waiting lounge, tea/coffee bar</td>
                </tr>
                <tr className="hover:bg-slate-800/50">
                  <td className="p-3 font-semibold text-white">5. Equipment Locker</td>
                  <td className="p-3 text-emerald-400 font-bold">80 sq.ft.</td>
                  <td className="p-3 text-amber-400">6.7%</td>
                  <td className="p-3 text-slate-400">Secure storage for camera lenses, mics, cabling, stands</td>
                </tr>
                <tr className="hover:bg-slate-800/50">
                  <td className="p-3 font-semibold text-white">6. Circulation & Utility</td>
                  <td className="p-3 text-emerald-400 font-bold">120 sq.ft.</td>
                  <td className="p-3 text-amber-400">10.0%</td>
                  <td className="p-3 text-slate-400">Acoustic air-lock entrance, rack server cabinet, hallways</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )
    },

    // Slide 7: Room 1 - Recording Studio
    {
      id: 'room_recording',
      title: '6. Program Data: Main Recording & Production Studio',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 space-y-3 text-xs md:text-sm">
            <div className="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-amber-400 text-base">Space Specifications</span>
                <span className="bg-emerald-950 text-emerald-400 px-2.5 py-1 rounded-full text-xs font-bold">450 SQ.FT.</span>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2"><Users className="w-4 h-4 text-emerald-400"/> <strong>Occupancy:</strong> 1 to 5 Persons</li>
                <li className="flex items-center gap-2"><Tv className="w-4 h-4 text-emerald-400"/> <strong>Equipment:</strong> 3x 4K Cameras, Teleprompter, Dimmable Softboxes, Green Screen Roll</li>
                <li className="flex items-center gap-2"><Volume2 className="w-4 h-4 text-emerald-400"/> <strong>Acoustics:</strong> Double-stud partition wall, NRC &gt; 0.85 timber slats</li>
                <li className="flex items-center gap-2"><Sun className="w-4 h-4 text-emerald-400"/> <strong>Lighting:</strong> 5-Point LED Grid with RGB ambient backlight strips</li>
              </ul>
            </div>

            <div className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-xl text-slate-300 text-xs">
              <strong>Architectural Note:</strong> Silent ducted air conditioning (&lt;25dB) ensures continuous recording without background HVAC noise.
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl">
              <img 
                src="/images/recording_studio.jpg" 
                alt="Main Recording Studio" 
                className="w-full h-80 object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 p-3 backdrop-blur-sm">
                <div className="text-xs font-bold text-amber-400">Concept Visual: Recording & Videography Studio</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 8: Room 2 - Control & Editing Room
    {
      id: 'room_editing',
      title: '7. Program Data: Editing & Control Center',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 space-y-3 text-xs md:text-sm">
            <div className="bg-slate-900/90 border border-amber-500/30 p-4 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-amber-400 text-base">Space Specifications</span>
                <span className="bg-amber-950 text-amber-400 px-2.5 py-1 rounded-full text-xs font-bold">250 SQ.FT.</span>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2"><Users className="w-4 h-4 text-amber-400"/> <strong>Occupancy:</strong> 1 to 3 Video Editors / Technicians</li>
                <li className="flex items-center gap-2"><Sliders className="w-4 h-4 text-amber-400"/> <strong>Equipment:</strong> Dual Mac Studio / RTX Editing Desks, Audio Mixer, Studio Reference Monitors, 100TB NAS</li>
                <li className="flex items-center gap-2"><Volume2 className="w-4 h-4 text-amber-400"/> <strong>Acoustics:</strong> Monitor isolation pads, acoustic wall tiles</li>
                <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-amber-400"/> <strong>Power & Net:</strong> Dedicated UPS power backup & 10GbE local network</li>
              </ul>
            </div>

            <div className="p-3 bg-amber-950/30 border border-amber-500/20 rounded-xl text-slate-300 text-xs">
              <strong>Architectural Note:</strong> Anti-glare bias lighting minimizes eye strain during extended video editing sessions.
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-2xl">
              <img 
                src="/images/editing_control_room.jpg" 
                alt="Editing & Control Room" 
                className="w-full h-80 object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 p-3 backdrop-blur-sm">
                <div className="text-xs font-bold text-emerald-400">Concept Visual: Editing Bay & Control Center</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 9: Room 3 - Audio Podcast Booth
    {
      id: 'room_audio',
      title: '8. Program Data: Soundproof Audio / Podcast Booth',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6 space-y-3 text-xs md:text-sm">
            <div className="bg-slate-900/90 border border-emerald-500/30 p-4 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-emerald-400 text-base">Space Specifications</span>
                <span className="bg-emerald-950 text-emerald-400 px-2.5 py-1 rounded-full text-xs font-bold">100 SQ.FT.</span>
              </div>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-center gap-2"><Users className="w-4 h-4 text-emerald-400"/> <strong>Occupancy:</strong> 1 to 2 Speakers / Podcasters</li>
                <li className="flex items-center gap-2"><Mic className="w-4 h-4 text-emerald-400"/> <strong>Equipment:</strong> Broadcast Dynamic Mics on Boom Arms, Headphones, Audio Interface</li>
                <li className="flex items-center gap-2"><Volume2 className="w-4 h-4 text-emerald-400"/> <strong>Acoustics:</strong> High Sound Transmission Class (STC &gt; 50), corner bass traps</li>
                <li className="flex items-center gap-2"><Sun className="w-4 h-4 text-emerald-400"/> <strong>Atmosphere:</strong> Warm wooden slats, cozy intimate recording lighting</li>
              </ul>
            </div>

            <div className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-xl text-slate-300 text-xs">
              <strong>Usage:</strong> Dedicated to podcast recording, audiobook voiceovers, and Quran recitation audio tracks.
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl">
              <img 
                src="/images/audio_podcast_booth.jpg" 
                alt="Audio Podcast Booth" 
                className="w-full h-80 object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-slate-950/80 p-3 backdrop-blur-sm">
                <div className="text-xs font-bold text-amber-400">Concept Visual: Soundproof Audio / Podcast Booth</div>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 10: Capital Requirement
    {
      id: 'funding',
      title: '9. Capital Allocation — ₹20 Lakhs Breakdown',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/90 border-2 border-emerald-500/50 p-6 rounded-2xl shadow-xl">
            <div className="text-3xl font-extrabold text-emerald-400 mb-1">₹15 LAKHS</div>
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wide mb-4">Studio Infrastructure & Capex (Initial Phase)</div>
            <div className="space-y-2.5 text-xs md:text-sm text-slate-300">
              <div className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-lg">✓ Initial Studio Setup, Furnishing & Acoustic Paneling</div>
              <div className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-lg">✓ Dimmable Studio Grid Lighting & Backdrops</div>
              <div className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-lg">✓ Editing Workstations, Audio Mixing & NAS Storage</div>
              <div className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-lg">✓ Core Camera & Audio Microphones Setup</div>
              <div className="p-2.5 bg-emerald-950/60 border border-emerald-500/30 rounded-lg text-emerald-300 font-semibold text-xs">
                💡 Note: Additional high-end cameras & advanced gear will be upgraded later InshaAllah as course revenue expands.
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border-2 border-amber-500/50 p-6 rounded-2xl shadow-xl">
            <div className="text-3xl font-extrabold text-amber-400 mb-1">₹5 LAKHS</div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wide mb-4">Organizational Growth Capital (20-Mo Seed Runway)</div>
            <div className="space-y-2.5 text-xs md:text-sm text-slate-300">
              <div className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-lg">✓ Seed Support for Hikma Hub Mobile App & LMS</div>
              <div className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-lg">✓ Initial Teacher Support & Admin Operations</div>
              <div className="flex items-center gap-2 p-2 bg-slate-800/60 rounded-lg">✓ Systems, Automation & Community Outreach</div>
              <div className="p-2.5 bg-amber-950/60 border border-amber-500/30 rounded-lg text-amber-300 font-semibold text-xs">
                💡 Note: Remaining operational and growth funds will be self-arranged directly from course enrollment revenues and publication sales InshaAllah.
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 11: How We Generate Revenue (Unit Economics)
    {
      id: 'revenue_mechanics',
      title: '10. Financial Mechanics — How We Generate Revenue',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900/90 border-2 border-emerald-500/40 p-5 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-400 uppercase">Monthly Revenue Target (Month 20)</span>
              <span className="bg-emerald-950 text-amber-400 text-xs font-extrabold px-2.5 py-1 rounded-full">~₹1.02 Cr / Year</span>
            </div>
            <div className="text-3xl font-black text-amber-400 mb-4">₹8,50,000 / mo</div>

            <div className="space-y-3 text-xs md:text-sm">
              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                <div className="font-bold text-white mb-1">1. Paid Diploma Subscriptions: ₹7,50,000/mo</div>
                <div className="text-slate-400 text-xs">
                  • Total Target Students: 6,000 enrolled<br/>
                  • Free Dawah Tier (75%): 4,500 students (Expanded community reach)<br/>
                  • Paid Certificate Tier (25%): 1,500 students @ ₹500/mo
                </div>
              </div>

              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                <div className="font-bold text-white mb-1">2. Publications & Local Print Media: ~₹52,500/mo</div>
                <div className="text-slate-400 text-xs">
                  Local production & supply of physical workbooks, textbooks, and Islamic educational guides (300 to 400 copies @ ₹150 average rate per copy).
                </div>
              </div>

              <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700">
                <div className="font-bold text-white mb-1">3. Studio Services & External Rentals: ~₹47,500/mo</div>
                <div className="text-slate-400 text-xs">
                  Off-peak studio recording & editing facilities provided to partner educational organizations.
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 border-2 border-amber-500/40 p-5 rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-amber-400 uppercase">Monthly Operating Expenses (Month 20)</span>
              <span className="bg-amber-950 text-emerald-400 text-xs font-extrabold px-2.5 py-1 rounded-full">~₹66 Lakhs / Year</span>
            </div>
            <div className="text-3xl font-black text-emerald-400 mb-4">₹5,50,000 / mo</div>

            <div className="space-y-2 text-xs md:text-sm text-slate-300">
              <div className="flex justify-between items-center p-2 bg-slate-800/50 rounded-lg">
                <span>Teacher Stipends & Faculty (10 Paid Teachers)</span>
                <span className="font-bold text-white">₹2,50,000</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-800/50 rounded-lg">
                <span>Studio Production & Gear Maintenance</span>
                <span className="font-bold text-white">₹1,00,000</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-800/50 rounded-lg">
                <span>App Hosting, Server & Tech Systems</span>
                <span className="font-bold text-white">₹80,000</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-800/50 rounded-lg">
                <span>Marketing & Community Outreach</span>
                <span className="font-bold text-white">₹70,000</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-800/50 rounded-lg">
                <span>Admin Operations & Utility Overhead</span>
                <span className="font-bold text-white">₹50,000</span>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 12: Exact Financial ROI Numbers & Breakeven
    {
      id: 'roi_numbers',
      title: '11. Financial ROI & Breakeven Pathway',
      content: (
        <div className="space-y-5">
          <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 border-2 border-emerald-500/40 p-5 rounded-2xl text-center shadow-2xl">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">PROJECTED NET SURPLUS AT MONTH 20</div>
            <div className="text-3xl md:text-5xl font-black text-white mb-1">
              +₹3,00,000 / Month Net Surplus
            </div>
            <div className="text-sm font-semibold text-emerald-400">
              (₹36 Lakhs / Year Net Profit Reinvested into Educational Expansion)
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-lg">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase mb-2">
                <Target className="w-4 h-4"/> Breakeven Point
              </div>
              <div className="text-2xl font-extrabold text-white mb-2">Month 14</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                At ~3,500 enrolled students (approx 1,000 paid subscribers), monthly revenue fully equals monthly operational costs. Zero further donation capital needed.
              </p>
            </div>

            <div className="bg-slate-900/90 border-2 border-emerald-500/40 p-5 rounded-2xl shadow-lg">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase mb-2">
                <BarChart3 className="w-4 h-4"/> Annual Financial Throughput
              </div>
              <div className="text-2xl font-extrabold text-amber-400 mb-2">180% ROI Rate</div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Initial ₹20L donation seed generates ₹36L annual net surplus by Month 20, fully recovering initial seed investment value within 24 months.
              </p>
            </div>

            <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-lg">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase mb-2">
                <ShieldCheck className="w-4 h-4"/> Self-Sustaining Independence
              </div>
              <div className="text-2xl font-extrabold text-white mb-2">100% Operational</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                The ecosystem automatically finances teacher salaries, studio upgrades, server hosting, and new course launches without external reliance.
              </p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 13: 20-Month Roadmap
    {
      id: 'roadmap',
      title: '12. Financial Journey — 20 Months Roadmap',
      content: (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { m: 'Month 0', title: 'Secure Funding', desc: 'Raise ₹20L total capital', tag: 'Start' },
            { m: 'Month 0-2', title: 'Setup Studio', desc: 'Build studio & recruit team', tag: 'Capex' },
            { m: 'Month 2-4', title: 'Launch App', desc: 'Deploy LMS & automation', tag: 'Systems' },
            { m: 'Month 4-8', title: 'Increase Reach', desc: 'Content boom & 5x visibility', tag: 'Media' },
            { m: 'Month 8-14', title: 'Reach Breakeven', desc: 'Hit 1,000 paid subscribers', tag: 'Milestone' },
            { m: 'Month 14-18', title: 'Scale Revenue', desc: 'Cross ₹6L/mo revenue', tag: 'Academics' },
            { m: 'Month 18-20', title: 'Net Surplus', desc: 'Generate +₹3L/mo surplus', tag: 'Financial' },
            { m: 'Month 20+', title: 'Self-Sustaining', desc: 'System finances future growth', tag: 'Goal' },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl hover:border-emerald-500/50 transition-all">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-bold text-amber-400">{item.m}</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded-full">{item.tag}</span>
              </div>
              <div className="font-bold text-white text-sm mb-1">{item.title}</div>
              <div className="text-xs text-slate-400">{item.desc}</div>
            </div>
          ))}
        </div>
      )
    },

    // Slide 14: Impact Projection & ROI
    {
      id: 'impact_roi',
      title: '13. Academic & Social Impact Projection',
      content: (
        <div className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/90">
            <table className="w-full text-left text-xs md:text-sm text-slate-300">
              <thead className="bg-emerald-950 text-amber-400 font-bold uppercase tracking-wider text-xs">
                <tr>
                  <th className="p-3">Metric</th>
                  <th className="p-3">Today</th>
                  <th className="p-3">Target (20 Months)</th>
                  <th className="p-3">Growth Multiplier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                <tr>
                  <td className="p-2.5 font-semibold text-white">Courses Offered</td>
                  <td className="p-2.5 text-slate-300">6</td>
                  <td className="p-2.5 text-emerald-400 font-bold">18+</td>
                  <td className="p-2.5 text-amber-400 font-bold">3x Growth</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold text-white">Enrolled Students</td>
                  <td className="p-2.5 text-slate-300">2,000+</td>
                  <td className="p-2.5 text-emerald-400 font-bold">6,000+</td>
                  <td className="p-2.5 text-amber-400 font-bold">3x Growth</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold text-white">Dedicated Teachers</td>
                  <td className="p-2.5 text-slate-300">10</td>
                  <td className="p-2.5 text-emerald-400 font-bold">10 (Same Team)</td>
                  <td className="p-2.5 text-amber-400 font-bold">3x Productivity</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold text-white">Social Reach / Visibility</td>
                  <td className="p-2.5 text-slate-300">1x Baseline</td>
                  <td className="p-2.5 text-emerald-400 font-bold">5x Expanded</td>
                  <td className="p-2.5 text-amber-400 font-bold">5x Reach</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-semibold text-white">Monthly Net Cashflow</td>
                  <td className="p-2.5 text-rose-400">₹0 (Donation Dependent)</td>
                  <td className="p-2.5 text-emerald-400 font-bold">+₹3,00,000 / month</td>
                  <td className="p-2.5 text-amber-400 font-bold">Self-Sustaining</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-gradient-to-r from-emerald-950 to-slate-900 p-4 rounded-xl border border-emerald-500/30 text-center">
            <div className="text-xs text-amber-400 font-bold uppercase mb-1">RETURN ON INVESTMENT FORMULA</div>
            <div className="text-sm md:text-base font-bold text-white">
              ₹10L Studio + ₹10L Runway = Self-Sustaining, Scalable & Impactful Hikma Hub Institution
            </div>
          </div>
        </div>
      )
    },

    // Slide 15: Closing Slide
    {
      id: 'closing',
      type: 'dark',
      content: (
        <div className="flex flex-col items-center justify-center text-center h-full px-6 text-white bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 rounded-3xl p-12 border border-emerald-500/20 shadow-2xl relative overflow-hidden">
          <div className="text-amber-400 text-2xl md:text-4xl font-extrabold italic mb-4 max-w-3xl leading-relaxed">
            "And say, 'My Lord, increase me in knowledge.'"
          </div>
          <div className="text-emerald-300 text-base md:text-lg mb-8 font-semibold">
            (Surah Taha 20:114)
          </div>

          <div className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4">
            INVEST TODAY. MULTIPLY IMPACT FOREVER.
          </div>

          <p className="text-slate-300 text-base md:text-lg max-w-xl mb-8">
            Together, let's build an everlasting legacy of Islamic knowledge and digital empowerment.
          </p>

          <a 
            href="/hikma_hub_studio_pitch.pptx" 
            download
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-lg shadow-xl hover:scale-105 transition-transform"
          >
            <Download className="w-6 h-6" /> Download PowerPoint Presentation (.pptx)
          </a>
        </div>
      )
    }
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape') {
        if (onClose) onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length, onClose]);

  const slide = slides[currentSlide];

  return (
    <div className="fixed inset-0 z-[99999] bg-slate-950 text-slate-100 flex flex-col justify-between p-4 md:p-6 overflow-hidden">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <img 
            src="/images/hikma_hub_logo.png" 
            alt="Hikma Hub Logo" 
            className="h-8 w-auto bg-white p-1 rounded-lg shadow-sm" 
          />
          <div>
            <div className="font-bold text-sm text-white">Hikma Hub Studio Concept & Financial Model</div>
            <div className="text-xs text-amber-400">Slide {currentSlide + 1} of {slides.length}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/hikma_hub_studio_pitch.pptx"
            download
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-all"
          >
            <Download className="w-4 h-4" /> Download .pptx
          </a>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
              title="Close Presentation View"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Slide Area */}
      <div className="flex-1 flex flex-col justify-center max-w-6xl w-full mx-auto my-4 overflow-y-auto">
        {slide.title && (
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-6 border-l-4 border-amber-500 pl-4">
            {slide.title}
          </h2>
        )}
        <div className="w-full">
          {slide.content}
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
        <div className="text-xs text-slate-500 hidden sm:block">
          Use ← → Keys to Navigate
        </div>

        {/* Progress Dots */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-md px-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentSlide 
                  ? 'w-6 bg-amber-400' 
                  : 'w-2 bg-slate-700 hover:bg-slate-500'
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Next / Prev buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentSlide((prev) => Math.max(prev - 1, 0))}
            disabled={currentSlide === 0}
            className="flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white font-semibold text-sm transition-all"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1))}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-30 text-white font-semibold text-sm transition-all shadow-lg"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
