
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Club, GolfCourse, Round, SkillLevel, Position } from '@/types';
import { defaultClubs } from '@/data/golfData';

interface GolfContextProps {
  skillLevel: SkillLevel;
  setSkillLevel: (level: SkillLevel) => void;
  clubs: Club[];
  updateClubDistance: (clubName: string, newDistance: number) => void;
  resetClubDistances: () => void;
  currentCourse: GolfCourse | null;
  setCurrentCourse: (course: GolfCourse | null) => void;
  currentPosition: Position | null;
  updateCurrentPosition: (position: Position) => void;
  rounds: Round[];
  addRound: (round: Round) => void;
  updateRound: (round: Round) => void;
  activeRound: Round | null;
  setActiveRound: (round: Round | null) => void;
}

const GolfContext = createContext<GolfContextProps | undefined>(undefined);

export const GolfProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Get stored data from localStorage or use defaults
  const storedSkillLevel = localStorage.getItem('skillLevel') as SkillLevel || 'beginner';
  const storedClubs = JSON.parse(localStorage.getItem('clubs') || 'null') || defaultClubs;
  const storedRounds = JSON.parse(localStorage.getItem('rounds') || '[]');

  const [skillLevel, setSkillLevel] = useState<SkillLevel>(storedSkillLevel);
  const [clubs, setClubs] = useState<Club[]>(storedClubs);
  const [currentCourse, setCurrentCourse] = useState<GolfCourse | null>(null);
  const [currentPosition, setCurrentPosition] = useState<Position | null>(null);
  const [rounds, setRounds] = useState<Round[]>(storedRounds);
  const [activeRound, setActiveRound] = useState<Round | null>(null);

  // Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('skillLevel', skillLevel);
  }, [skillLevel]);

  useEffect(() => {
    localStorage.setItem('clubs', JSON.stringify(clubs));
  }, [clubs]);

  useEffect(() => {
    localStorage.setItem('rounds', JSON.stringify(rounds));
  }, [rounds]);

  const updateClubDistance = (clubName: string, newDistance: number) => {
    setClubs(prevClubs => 
      prevClubs.map(club => 
        club.name === clubName 
          ? { ...club, customDistance: newDistance } 
          : club
      )
    );
  };

  const resetClubDistances = () => {
    setClubs(defaultClubs);
  };

  const updateCurrentPosition = (position: Position) => {
    setCurrentPosition(position);
  };

  const addRound = (round: Round) => {
    setRounds(prev => [...prev, round]);
  };

  const updateRound = (updatedRound: Round) => {
    setRounds(prev => 
      prev.map(round => 
        round.id === updatedRound.id ? updatedRound : round
      )
    );
  };

  return (
    <GolfContext.Provider
      value={{
        skillLevel,
        setSkillLevel,
        clubs,
        updateClubDistance,
        resetClubDistances,
        currentCourse,
        setCurrentCourse,
        currentPosition,
        updateCurrentPosition,
        rounds,
        addRound,
        updateRound,
        activeRound,
        setActiveRound
      }}
    >
      {children}
    </GolfContext.Provider>
  );
};

export const useGolf = () => {
  const context = useContext(GolfContext);
  if (context === undefined) {
    throw new Error('useGolf must be used within a GolfProvider');
  }
  return context;
};
