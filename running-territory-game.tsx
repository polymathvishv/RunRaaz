import React, { useState, useEffect } from 'react';
import { MapPin, Trophy, Users, Zap, Flag, Crown, Timer, TrendingUp, Navigation, Calendar, Gift, Flame, Wind, Mountain } from 'lucide-react';

const RunRaaj = () => {
  const [user, setUser] = useState({
    name: 'Runner',
    level: 5,
    xp: 2340,
    totalKm: 47.3,
    territoriesClaimed: 8,
    faction: 'Agni Warriors',
    factionAbility: 'Speed Burst',
    abilityCharges: 3
  });

  const [activeRun, setActiveRun] = useState(null);
  const [runTime, setRunTime] = useState(0);
  const [currentLocation, setCurrentLocation] = useState({ lat: 22.470701, lng: 70.057732 }); // Jamnagar
  const [gpsAccuracy, setGpsAccuracy] = useState(12);
  
  const [territories, setTerritories] = useState([
    { id: 1, name: 'Gandhi Nagar Park', owner: 'Agni Warriors', strength: 85, distance: 0.3, color: '#FF6B35', lat: 22.471, lng: 70.058, activeDefenders: 3 },
    { id: 2, name: 'Marine Drive Plaza', owner: 'Vayu Runners', strength: 92, distance: 0.7, color: '#4ECDC4', lat: 22.472, lng: 70.059, activeDefenders: 5 },
    { id: 3, name: 'Lotus Temple Zone', owner: null, strength: 0, distance: 1.2, color: '#95E1D3', lat: 22.469, lng: 70.056, activeDefenders: 0 },
    { id: 4, name: 'CP Central Circle', owner: 'Prithvi Squad', strength: 78, distance: 1.8, color: '#F38181', lat: 22.468, lng: 70.060, activeDefenders: 2 },
    { id: 5, name: 'Qutub Minar Area', owner: 'Agni Warriors', strength: 65, distance: 2.1, color: '#FF6B35', lat: 22.473, lng: 70.061, activeDefenders: 1 },
  ]);

  const [communityEvents, setCommunityEvents] = useState([
    { 
      id: 1, 
      name: 'Diwali Victory Run', 
      description: 'Capture 5 territories during Diwali week',
      reward: '500 XP + Festival Badge',
      endsIn: '2 days',
      progress: 2,
      total: 5,
      type: 'festival',
      participants: 847
    },
    { 
      id: 2, 
      name: 'Morning Raaga Challenge', 
      description: 'Complete 3 runs before 7 AM this week',
      reward: '300 XP + Early Bird Title',
      endsIn: '5 days',
      progress: 1,
      total: 3,
      type: 'challenge',
      participants: 423
    },
    { 
      id: 3, 
      name: 'Faction War Weekend', 
      description: 'Help Agni Warriors dominate the leaderboard',
      reward: 'Legendary Gear + 1000 XP',
      endsIn: '1 day',
      progress: 67,
      total: 100,
      type: 'faction-war',
      participants: 1203
    }
  ]);

  const [leaderboard, setLeaderboard] = useState([
    { rank: 1, name: 'Priya Sharma', faction: 'Agni Warriors', km: 156.8, territories: 23 },
    { rank: 2, name: 'Rahul Verma', faction: 'Vayu Runners', km: 142.3, territories: 19 },
    { rank: 3, name: 'Anjali Singh', faction: 'Prithvi Squad', km: 138.9, territories: 21 },
    { rank: 4, name: 'Arjun Patel', faction: 'Agni Warriors', km: 129.4, territories: 17 },
    { rank: 5, name: 'You', faction: 'Agni Warriors', km: 47.3, territories: 8 },
  ]);

  const [activeTab, setActiveTab] = useState('map');

  useEffect(() => {
    let interval;
    if (activeRun) {
      interval = setInterval(() => {
        setRunTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeRun]);

  const startRun = () => {
    setActiveRun({
      startTime: Date.now(),
      distance: 0,
      pace: 0,
      captureProgress: 0
    });
    setRunTime(0);
  };

  const endRun = () => {
    if (activeRun) {
      const distance = (Math.random() * 3 + 2).toFixed(1);
      const xpGained = Math.floor(distance * 50);
      
      setUser(prev => ({
        ...prev,
        totalKm: (parseFloat(prev.totalKm) + parseFloat(distance)).toFixed(1),
        xp: prev.xp + xpGained
      }));

      // Simulate territory capture
      const nearbyTerritory = territories.find(t => !t.owner || Math.random() > 0.5);
      if (nearbyTerritory) {
        setTerritories(prev => prev.map(t => 
          t.id === nearbyTerritory.id 
            ? { ...t, owner: user.faction, strength: Math.min(100, (t.strength || 0) + 20), color: '#FF6B35' }
            : t
        ));
        setUser(prev => ({ ...prev, territoriesClaimed: prev.territoriesClaimed + 1 }));
      }
      
      setActiveRun(null);
      setRunTime(0);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const attackTerritory = (territory) => {
    if (activeRun && territory.owner !== user.faction) {
      alert(`Starting attack on ${territory.name}! Keep running to weaken their control.`);
    } else if (!activeRun) {
      alert('Start a run first to attack territories!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Crown className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">RunRaaj</h1>
                <p className="text-xs text-orange-100">राज करो दौड़ के साथ</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm opacity-90">{user.name}</div>
              <div className="text-xs text-orange-100">Level {user.level} • {user.faction}</div>
            </div>
          </div>
          
          {/* XP Bar */}
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-yellow-300 h-full transition-all duration-500"
              style={{ width: `${(user.xp % 1000) / 10}%` }}
            />
          </div>
          <div className="text-xs text-orange-100 mt-1">{user.xp % 1000}/1000 XP to Level {user.level + 1}</div>
        </div>
      </div>

      {/* Active Run Banner */}
      {activeRun && (
        <div className="bg-green-500 text-white p-4 shadow-lg">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Zap className="w-6 h-6 animate-pulse" />
              <div>
                <div className="font-bold">Run Active</div>
                <div className="text-sm">Time: {formatTime(runTime)}</div>
              </div>
            </div>
            <button 
              onClick={endRun}
              className="bg-white text-green-600 px-6 py-2 rounded-lg font-bold hover:bg-green-50 transition-colors"
            >
              End Run
            </button>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto flex">
          {['map', 'stats', 'leaderboard'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 font-semibold capitalize transition-colors ${
                activeTab === tab 
                  ? 'text-orange-600 border-b-2 border-orange-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'map' && <MapPin className="w-5 h-5 inline mr-1" />}
              {tab === 'stats' && <TrendingUp className="w-5 h-5 inline mr-1" />}
              {tab === 'leaderboard' && <Trophy className="w-5 h-5 inline mr-1" />}
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Map View */}
        {activeTab === 'map' && (
          <div>
            <div className="mb-4 text-center">
              {!activeRun ? (
                <button 
                  onClick={startRun}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                >
                  🏃 Start Running
                </button>
              ) : (
                <div className="bg-green-100 border-2 border-green-400 rounded-2xl p-4">
                  <div className="text-2xl font-bold text-green-700 mb-2">
                    {formatTime(runTime)}
                  </div>
                  <div className="text-sm text-green-600">Run through territories to claim them!</div>
                </div>
              )}
            </div>

            {/* Territories List */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Flag className="w-6 h-6" />
                Nearby Territories
              </h2>
              {territories.map(territory => (
                <div 
                  key={territory.id}
                  className="bg-white rounded-xl shadow-md p-4 border-2 hover:shadow-lg transition-shadow"
                  style={{ borderColor: territory.owner ? territory.color : '#e5e7eb' }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-800">{territory.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        {territory.distance} km away
                      </div>
                    </div>
                    {territory.owner && (
                      <div className="text-right">
                        <div className="text-xs text-gray-500">Controlled by</div>
                        <div className="font-semibold" style={{ color: territory.color }}>
                          {territory.owner}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Strength Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Control Strength</span>
                      <span>{territory.strength}%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="h-full transition-all duration-500"
                        style={{ 
                          width: `${territory.strength}%`,
                          backgroundColor: territory.color
                        }}
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {territory.owner === user.faction ? (
                      <button className="flex-1 bg-green-100 text-green-700 py-2 rounded-lg font-semibold text-sm">
                        ✓ Defending
                      </button>
                    ) : territory.owner ? (
                      <button 
                        onClick={() => attackTerritory(territory)}
                        className="flex-1 bg-red-100 text-red-700 py-2 rounded-lg font-semibold text-sm hover:bg-red-200 transition-colors"
                      >
                        ⚔️ Attack
                      </button>
                    ) : (
                      <button 
                        onClick={() => attackTerritory(territory)}
                        className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-lg font-semibold text-sm hover:bg-blue-200 transition-colors"
                      >
                        🚩 Claim
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats View */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Stats</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold mb-1">{user.totalKm} km</div>
                <div className="text-orange-100 text-sm">Total Distance</div>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 text-white rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold mb-1">{user.territoriesClaimed}</div>
                <div className="text-blue-100 text-sm">Territories Claimed</div>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-teal-500 text-white rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold mb-1">Level {user.level}</div>
                <div className="text-green-100 text-sm">Current Level</div>
              </div>
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 text-white rounded-xl p-6 shadow-lg">
                <div className="text-3xl font-bold mb-1">{user.xp}</div>
                <div className="text-yellow-100 text-sm">Total XP</div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Your Faction: {user.faction}
              </h3>
              <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-700">Faction Power</span>
                  <span className="text-2xl font-bold text-orange-600">1,247</span>
                </div>
                <div className="text-sm text-gray-600">
                  Combined strength of all {user.faction} members
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-bold text-lg mb-3">Recent Achievements</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                  <Trophy className="w-8 h-8 text-yellow-600" />
                  <div>
                    <div className="font-semibold text-gray-800">Territory Master</div>
                    <div className="text-sm text-gray-600">Claimed 5 territories in a week</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Zap className="w-8 h-8 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-800">Speed Demon</div>
                    <div className="text-sm text-gray-600">Maintained 5 min/km pace for 5km</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard View */}
        {activeTab === 'leaderboard' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Trophy className="w-7 h-7 text-yellow-600" />
              Top Runners
            </h2>
            
            <div className="space-y-3">
              {leaderboard.map((runner, idx) => (
                <div 
                  key={idx}
                  className={`bg-white rounded-xl shadow-md p-4 ${
                    runner.name === 'You' ? 'border-2 border-orange-400 bg-orange-50' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                      runner.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                      runner.rank === 2 ? 'bg-gray-300 text-gray-700' :
                      runner.rank === 3 ? 'bg-orange-400 text-orange-900' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {runner.rank === 1 ? '🥇' : runner.rank === 2 ? '🥈' : runner.rank === 3 ? '🥉' : runner.rank}
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-gray-800">{runner.name}</div>
                      <div className="text-sm text-gray-600">{runner.faction}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-orange-600">{runner.km} km</div>
                      <div className="text-sm text-gray-600">{runner.territories} territories</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl p-6 shadow-lg">
              <h3 className="font-bold text-lg mb-2">Weekly Challenge</h3>
              <p className="text-sm text-purple-100 mb-3">
                Capture 3 new territories this week to win bonus XP!
              </p>
              <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                <div className="bg-yellow-300 h-full" style={{ width: '66%' }} />
              </div>
              <div className="text-xs text-purple-100 mt-1">2/3 territories captured</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RunRaaj;