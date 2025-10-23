import React, { createContext, useContext, ReactNode, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { SEED_USERS, SEED_TASK_SUBMISSIONS, SEED_LESSONS, SEED_POSTS, SEED_ECO_TASKS, PREMIUM_BADGES, SEED_ANNOUNCEMENTS, SEED_REWARDS, Reward } from '../data/seed';
import { LevelUpInfo } from './AuthContext';

// --- NEW CONFIGURATION ---
export const LEVEL_THRESHOLDS: { [level: number]: number } = {
  1: 0,
  2: 125,
  3: 250,
  4: 450,
  5: 700,
};

const LEVEL_CONFIG: { [level: number]: { lessons: number; tasks: number; points: number; badgeName: string; } } = {
  2: { lessons: 0, tasks: 3, points: 50, badgeName: 'Eco-Beginner' },
  3: { lessons: 5, tasks: 6, points: 150, badgeName: 'Eco-Advocate' },
  4: { lessons: 10, tasks: 10, points: 200, badgeName: 'Eco-Champion' },
  5: { lessons: 15, tasks: 14, points: 250, badgeName: 'Eco-Hero' },
  // Future levels can be added here
};


// --- TYPE DEFINITIONS ---
export interface Badge {
  level: number;
  name: string;
  icon: string; // For potential custom icons later
}

export interface User {
  id: number;
  name: string;
  email: string;
  password?: string;
  role: 'Student' | 'Teacher' | 'Admin' | 'NGO';
  onboardingComplete: boolean;
  tutorialSeen: boolean;
  ecoPoints: number;
  level: string;
  badges: Badge[];
  lessonProgress?: { [lessonId: number]: { score: number } };
  completedTaskIds: number[];
  school?: string;
  redeemedRewardIds: number[];
}

export interface TaskSubmission {
  id: number;
  userId: number;
  userName:string;
  taskId: number; // Links to a specific EcoTask
  title: string;
  status: 'pending' | 'approved' | 'rejected';
  fileUrl?: string; // URL to uploaded proof (base64)
  mediaType?: 'image' | 'video';
  feedback?: string;
}
export interface EcoTask {
  id: number;
  title: string;
  description: string;
  requiredLevel: number;
  points: number;
  type: 'upload' | 'quiz';
  quiz?: QuizQuestion[]; // Only for quiz type
  badgeAwarded?: string;
  impactType?: 'trees' | 'waste' | 'water' | 'energy' | 'community';
  impactValue?: number;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  imageUrl?: string;
}

export interface Lesson {
  id: number;
  title: string;
  category: string;
  subCategory?: string; // New field for sub-modules
  description: string;
  youtubeVideoId: string;
  duration: number; // Duration in minutes
  quiz: QuizQuestion[];
}


export interface Post {
  id: number;
  userId: number;
  userName: string;
  authorRole: 'Teacher' | 'Admin' | 'NGO' | 'Student';
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'badge';
  likes: number[]; // Array of user IDs who have liked the post
  timestamp: string;
  school?: string; // For Teacher posts
  taggedInitiativeId?: number;
}

export interface Announcement {
    id: number;
    title: string;
    content: string;
    author: string;
    timestamp: string;
    school?: string;
}

export interface Initiative {
    id: number;
    ngoId: number;
    ngoName: string;
    title: string;
    content: string;
    timestamp: string;
}

// Context Type
interface DataContextType {
  users: User[];
  addUser: (user: User) => void;
  updateUser: (user: User, setLevelUpInfo?: (info: LevelUpInfo | null) => void) => void;
  taskSubmissions: TaskSubmission[];
  addTaskSubmission: (submission: Omit<TaskSubmission, 'id'|'status'|'userName'>, setLevelUpInfo: (info: LevelUpInfo | null) => void) => void;
  updateTaskStatus: (submissionId: number, status: 'approved' | 'rejected', feedback?: string) => void;
  lessons: Lesson[];
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'timestamp' | 'likes'>) => void;
  likePost: (postId: number, userId: number) => void;
  completeLesson: (userId: number, lessonId: number, score: number, points: number, setLevelUpInfo: (info: LevelUpInfo | null) => void) => void;
  ecoTasks: EcoTask[];
  premiumBadges: (Omit<Badge, 'level'> & { description: string })[];
  completeEcoTask: (userId: number, taskId: number, setLevelUpInfo: (info: LevelUpInfo | null) => void) => void;
  addEcoTask: (task: Omit<EcoTask, 'id'>) => void;
  announcements: Announcement[];
  addAnnouncement: (announcement: Omit<Announcement, 'id' | 'timestamp' | 'author' | 'school'>, author: User) => void;
  schools: { name: string; userCount: number; totalPoints: number; }[];
  rewards: Reward[];
  redeemReward: (userId: number, rewardId: number) => boolean;
  initiatives: Initiative[];
  addInitiative: (initiative: Omit<Initiative, 'id' | 'timestamp' | 'ngoName'>, author: User) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

// Provider Component
export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useLocalStorage<User[]>('greenquest_users', SEED_USERS);
  const [taskSubmissions, setTaskSubmissions] = useLocalStorage<TaskSubmission[]>('greenquest_task_submissions', SEED_TASK_SUBMISSIONS);
  const [lessons, setLessons] = useLocalStorage<Lesson[]>('greenquest_lessons', SEED_LESSONS);
  const [posts, setPosts] = useLocalStorage<Post[]>('greenquest_posts', SEED_POSTS);
  const [ecoTasks, setEcoTasks] = useLocalStorage<EcoTask[]>('greenquest_ecotasks', SEED_ECO_TASKS);
  const [announcements, setAnnouncements] = useLocalStorage<Announcement[]>('greenquest_announcements', SEED_ANNOUNCEMENTS);
  const [rewards, setRewards] = useLocalStorage<Reward[]>('greenquest_rewards', SEED_REWARDS);
  const [initiatives, setInitiatives] = useLocalStorage<Initiative[]>('greenquest_initiatives', []);

  const schools = useMemo(() => {
    const schoolData: { [key: string]: { name: string; userCount: number; totalPoints: number } } = {};
    users.forEach(user => {
      if (user.school) {
        if (!schoolData[user.school]) {
          schoolData[user.school] = { name: user.school, userCount: 0, totalPoints: 0 };
        }
        schoolData[user.school].userCount++;
        if (user.role === 'Student') {
            schoolData[user.school].totalPoints += user.ecoPoints;
        }
      }
    });
    return Object.values(schoolData).sort((a, b) => b.totalPoints - a.totalPoints);
  }, [users]);


  const addUser = (user: User) => {
    setUsers(prevUsers => [...prevUsers, user]);
  };

  const checkAndApplyLevelUp = (user: User, setLevelUpInfo: (info: LevelUpInfo | null) => void): User => {
    const currentLevelNum = parseInt(user.level.split(' ')[1]);
    const nextLevelNum = currentLevelNum + 1;
    
    // Check points-based level up
    const pointsForNextLevel = LEVEL_THRESHOLDS[nextLevelNum];
    if (pointsForNextLevel && user.ecoPoints >= pointsForNextLevel) {
       const badgeConfig = PREMIUM_BADGES.find(b => b.name === `Eco-Level ${nextLevelNum}`);
       const newLevel = `Level ${nextLevelNum}`;
       const newBadge: Badge = { level: nextLevelNum, name: badgeConfig?.name || `Level ${nextLevelNum} Achieved`, icon: 'BadgeIcon' };
        
       const updatedUser: User = {
        ...user,
        level: newLevel,
        badges: [...user.badges, newBadge],
       };

       setLevelUpInfo({
         newLevel,
         pointsAwarded: 0, // No extra points, level up is the reward
         badge: newBadge,
       });

       // Return user after one level up to prevent recursive multi-level jumps
       return updatedUser;
    }

    return user;
  };

  const updateUser = (updatedUser: User, setLevelUpInfo?: (info: LevelUpInfo | null) => void) => {
    let userToUpdate = updatedUser;
    if (setLevelUpInfo) {
      userToUpdate = checkAndApplyLevelUp(updatedUser, setLevelUpInfo);
    }
    setUsers(prevUsers => prevUsers.map(u => u.id === userToUpdate.id ? userToUpdate : u));
  }
  
  const addTaskSubmission = (submission: Omit<TaskSubmission, 'id'|'status'|'userName'>, setLevelUpInfo: (info: LevelUpInfo | null) => void) => {
     const user = users.find(u => u.id === submission.userId);
     if (!user) return;

     const task = ecoTasks.find(t => t.id === submission.taskId);
     if (!task) return;

     const newSubmission: TaskSubmission = {
       ...submission,
       id: Date.now(),
       status: 'pending',
       userName: user.name,
     };
     setTaskSubmissions(prev => [...prev, newSubmission]);
  }

  const updateTaskStatus = (submissionId: number, status: 'approved' | 'rejected', feedback?: string) => {
    const submission = taskSubmissions.find(s => s.id === submissionId);
    if (!submission) return;

    // Set a timeout to remove the 'just-decided' flag after animation
    const updatedSubmission = { ...submission, status, feedback };
    setTaskSubmissions(prevSubmissions =>
      prevSubmissions.map(sub =>
        sub.id === submissionId ? updatedSubmission : sub
      )
    );

    if (status === 'approved') {
       const user = users.find(u => u.id === submission.userId);
       if(user && !user.completedTaskIds.includes(submission.taskId)){
          completeEcoTask(submission.userId, submission.taskId, () => {});
       }
    }
  };

  const addPost = (postData: Omit<Post, 'id' | 'timestamp' | 'likes'>) => {
    const author = users.find(u => u.id === postData.userId);
    if (!author) return;

    const newPost: Post = {
      ...postData,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      likes: [],
      school: author.school,
    };
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  const likePost = (postId: number, userId: number) => {
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          const likes = post.likes || [];
          const userHasLiked = likes.includes(userId);
          if (userHasLiked) {
            return { ...post, likes: likes.filter(id => id !== userId) };
          } else {
            return { ...post, likes: [...likes, userId] };
          }
        }
        return post;
      })
    );
  };

  const completeLesson = (userId: number, lessonId: number, score: number, points: number, setLevelUpInfo: (info: LevelUpInfo | null) => void) => {
    setUsers(prevUsers => prevUsers.map(user => {
      if (user.id === userId) {
        const newProgress = { ...user.lessonProgress, [lessonId]: { score } };
        const newPoints = user.ecoPoints + points;
        let updatedUser = { ...user, lessonProgress: newProgress, ecoPoints: newPoints };
        return checkAndApplyLevelUp(updatedUser, setLevelUpInfo);
      }
      return user;
    }));
  };
  
  const completeEcoTask = (userId: number, taskId: number, setLevelUpInfo: (info: LevelUpInfo | null) => void) => {
    const task = ecoTasks.find(t => t.id === taskId);
    if (!task) return;

    setUsers(prevUsers => prevUsers.map(user => {
      if (user.id === userId && !user.completedTaskIds.includes(taskId)) {
        let updatedUser = {
          ...user,
          completedTaskIds: [...user.completedTaskIds, taskId],
          ecoPoints: user.ecoPoints + task.points
        };
        
        if (task.badgeAwarded) {
          const badgeInfo = PREMIUM_BADGES.find(b => b.name === task.badgeAwarded);
          const userHasBadge = updatedUser.badges.some(b => b.name === task.badgeAwarded);
          if (badgeInfo && !userHasBadge) {
            const newBadge: Badge = {
              name: badgeInfo.name,
              icon: badgeInfo.icon,
              level: task.requiredLevel,
            };
            updatedUser.badges = [...updatedUser.badges, newBadge];
          }
        }

        return checkAndApplyLevelUp(updatedUser, setLevelUpInfo);
      }
      return user;
    }));
  };

    const addEcoTask = (taskData: Omit<EcoTask, 'id'>) => {
        const newEcoTask: EcoTask = {
            ...taskData,
            id: Date.now(),
        };
        setEcoTasks(prevTasks => [newEcoTask, ...prevTasks]);
    };

    const addAnnouncement = (announcementData: Omit<Announcement, 'id' | 'timestamp' | 'author' | 'school'>, author: User) => {
        const newAnnouncement: Announcement = {
            ...announcementData,
            id: Date.now(),
            author: author.name,
            school: author.school,
            timestamp: new Date().toISOString(),
        };
        setAnnouncements(prev => [newAnnouncement, ...prev]);
    };

    const redeemReward = (userId: number, rewardId: number): boolean => {
        const user = users.find(u => u.id === userId);
        const reward = rewards.find(r => r.id === rewardId);

        if (!user || !reward || user.redeemedRewardIds.includes(rewardId) || user.ecoPoints < reward.points) {
            return false;
        }

        const updatedUser: User = {
            ...user,
            ecoPoints: user.ecoPoints - reward.points,
            redeemedRewardIds: [...user.redeemedRewardIds, rewardId],
        };

        updateUser(updatedUser);
        return true;
    };

    const addInitiative = (initiativeData: Omit<Initiative, 'id' | 'timestamp' | 'ngoName'>, author: User) => {
        if (author.role !== 'NGO') return;
        const newInitiative: Initiative = {
            ...initiativeData,
            id: Date.now(),
            ngoName: author.name,
            timestamp: new Date().toISOString(),
        };
        setInitiatives(prev => [newInitiative, ...prev]);
    };


  const value = {
    users,
    addUser,
    updateUser,
    taskSubmissions,
    addTaskSubmission,
    updateTaskStatus,
    lessons,
    posts,
    addPost,
    likePost: likePost,
    completeLesson,
    ecoTasks,
    premiumBadges: PREMIUM_BADGES,
    completeEcoTask,
    addEcoTask,
    announcements,
    addAnnouncement,
    schools,
    rewards,
    redeemReward,
    initiatives,
    addInitiative,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
