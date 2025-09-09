
'use server';

import { db } from '@/lib/firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

// Function to save any type of assessment results for a user
export async function saveUserAssessment(userId: string, assessmentType: 'stream' | 'career', data: any) {
  if (!userId) {
    throw new Error('User is not authenticated.');
  }
  const userDocRef = doc(db, 'users', userId, 'assessments', assessmentType);
  await setDoc(userDocRef, { ...data, completedAt: serverTimestamp() }, { merge: true });
}

// Function to get assessment results for a user
export async function getUserAssessment(userId: string, assessmentType: 'stream' | 'career') {
  if (!userId) {
    throw new Error('User is not authenticated.');
  }
  const userDocRef = doc(db, 'users', userId, 'assessments', assessmentType);
  const docSnap = await getDoc(userDocRef);

  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    return null;
  }
}

// Function to save a generated roadmap for a user
export async function saveUserRoadmap(userId: string, goal: string, data: any) {
    if (!userId) {
        throw new Error('User is not authenticated.');
    }
    const roadmapDocRef = doc(db, 'users', userId, 'roadmaps', goal);
    await setDoc(roadmapDocRef, { ...data, goal, createdAt: serverTimestamp() }, { merge: true });
}

// Function to get a specific roadmap for a user
export async function getUserRoadmap(userId: string, goal: string) {
    if (!userId) {
        throw new Error('User is not authenticated.');
    }
    const roadmapDocRef = doc(db, 'users', userId, 'roadmaps', goal);
    const docSnap = await getDoc(roadmapDocRef);

    if (docSnap.exists()) {
        return docSnap.data();
    } else {
        return null;
    }
}
