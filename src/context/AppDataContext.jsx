import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { db } from '../services/firebase';
import { collection, doc, setDoc, deleteDoc, getDocs, query } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const AppDataContext = createContext();

export const useAppData = () => useContext(AppDataContext);

export const AppDataProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [savedDestinations, setSavedDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch destinations wrapper wrapped in useCallback to avoid constant reference updates
  const fetchDestinations = useCallback(async () => {
    if (!currentUser) {
      setSavedDestinations([]);
      return;
    }
    setLoading(true);
    try {
      const q = query(collection(db, `users/${currentUser.uid}/destinations`));
      const querySnapshot = await getDocs(q);
      const dests = [];
      querySnapshot.forEach((doc) => {
        dests.push({ id: doc.id, ...doc.data() });
      });
      setSavedDestinations(dests);
      setError(null);
    } catch (err) {
      console.error("Error fetching destinations", err);
      setError("Failed to load your destinations");
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchDestinations();
  }, [fetchDestinations]);

  const saveDestination = async (destination) => {
    if (!currentUser) throw new Error("Must be logged in to save destinations");
    try {
      // Create an ID via country and city names, falling back to a timestamp if needed for uniqueness
      const safeCity = destination.city || 'general';
      const docId = `${destination.country}_${safeCity}_${Date.now()}`.replace(/\s+/g, '_').toLowerCase();
      const docRef = doc(db, `users/${currentUser.uid}/destinations`, docId);
      
      const destinationWithTimestamp = {
        ...destination,
        savedAt: new Date().toISOString()
      };
      
      await setDoc(docRef, destinationWithTimestamp, { merge: true });
      await fetchDestinations(); // Refresh
    } catch (err) {
      console.error("Error saving destination", err);
      throw err;
    }
  };

  const removeDestination = async (id) => {
    if (!currentUser) return;
    try {
      await deleteDoc(doc(db, `users/${currentUser.uid}/destinations`, id));
      setSavedDestinations(prev => prev.filter(dest => dest.id !== id));
    } catch (err) {
      console.error("Error removing destination", err);
      throw err;
    }
  };

  const value = {
    savedDestinations,
    loading,
    error,
    saveDestination,
    removeDestination,
    refreshDestinations: fetchDestinations
  };

  return (
    <AppDataContext.Provider value={value}>
      {children}
    </AppDataContext.Provider>
  );
};
