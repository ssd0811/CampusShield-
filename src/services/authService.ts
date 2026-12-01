import { Student, LoginCredentials, SignupData } from '../types/auth';

const SESSION_KEY = 'campusshield_student_session';
const PROFILES_KEY = 'campusshield_student_profiles_sdmcet_clean_v1';

const DEFAULT_DEMO_STUDENT: Student = {
  id: 'std_sdmcet_student',
  fullName: 'SDMCET Student',
  studentId: '2SD21CS001',
  email: 'student@sdmcet.ac.in',
  phone: '0836-2447465',
  department: 'Computer Science & Engineering',
  yearSemester: '3rd Year / 6th Semester',
  avatarUrl: '',
  emergencyContactName: 'SDMCET Campus Control Room',
  emergencyContactPhone: '0836-2447465',
  bloodGroup: '',
  dormOrAddress: 'SDMCET Campus, Dhavalagiri, Dharwad - 580002',
  createdAt: new Date().toISOString(),
};

// Internal memory for auth checks
const mockCredentialsDb: Record<string, string> = {
  'student@sdmcet.ac.in': 'Campus@2026',
};

function getStoredProfiles(): Record<string, Student> {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    if (!raw) {
      localStorage.removeItem('campusshield_student_profiles');
      const initial = { [DEFAULT_DEMO_STUDENT.id]: DEFAULT_DEMO_STUDENT };
      localStorage.setItem(PROFILES_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch {
    return { [DEFAULT_DEMO_STUDENT.id]: DEFAULT_DEMO_STUDENT };
  }
}

function saveProfiles(profiles: Record<string, Student>) {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  } catch (e) {
    console.error('Error saving student profiles:', e);
  }
}

export const authService = {
  async loginStudent(credentials: LoginCredentials): Promise<Student> {
    await new Promise((resolve) => setTimeout(resolve, 350));

    const email = credentials.email.trim().toLowerCase();

    if (!email || !credentials.password) {
      throw new Error('Please enter both your college email and password.');
    }

    if (!email.includes('@')) {
      throw new Error('Please enter a valid college email address.');
    }

    const profiles = getStoredProfiles();
    const existing = Object.values(profiles).find(
      (s) => s.email.toLowerCase() === email
    );

    if (existing) {
      sessionStorage.setItem(SESSION_KEY, existing.id);
      if (credentials.rememberMe) {
        localStorage.setItem(SESSION_KEY, existing.id);
      }
      return existing;
    }

    if (
      email === DEFAULT_DEMO_STUDENT.email.toLowerCase() ||
      email === 'student@sdmcet.ac.in'
    ) {
      sessionStorage.setItem(SESSION_KEY, DEFAULT_DEMO_STUDENT.id);
      if (credentials.rememberMe) {
        localStorage.setItem(SESSION_KEY, DEFAULT_DEMO_STUDENT.id);
      }
      return DEFAULT_DEMO_STUDENT;
    }

    // Allow quick student demo login with valid email format
    const newStudent: Student = {
      id: `std_${Date.now()}`,
      fullName: email.split('@')[0].replace('.', ' ').toUpperCase(),
      studentId: `2026CSB${Math.floor(1000 + Math.random() * 9000)}`,
      email: email,
      phone: '+91 98765 00000',
      department: 'School of Technology',
      yearSemester: '2nd Year / 4th Semester',
      createdAt: new Date().toISOString(),
    };

    profiles[newStudent.id] = newStudent;
    saveProfiles(profiles);

    sessionStorage.setItem(SESSION_KEY, newStudent.id);
    if (credentials.rememberMe) {
      localStorage.setItem(SESSION_KEY, newStudent.id);
    }
    return newStudent;
  },

  async signupStudent(data: SignupData): Promise<Student> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const email = data.email.trim().toLowerCase();
    const profiles = getStoredProfiles();

    const existing = Object.values(profiles).find(
      (s) => s.email.toLowerCase() === email
    );
    if (existing) {
      throw new Error('An account with this college email already exists. Please log in.');
    }

    const newStudent: Student = {
      id: `std_${Date.now()}`,
      fullName: data.fullName.trim(),
      studentId: data.studentId.trim(),
      email: email,
      phone: data.phone.trim(),
      department: data.department,
      yearSemester: data.yearSemester,
      dormOrAddress: data.dormOrAddress?.trim(),
      emergencyContactName: data.emergencyContactName?.trim(),
      emergencyContactPhone: data.emergencyContactPhone?.trim(),
      bloodGroup: data.bloodGroup,
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.fullName)}&background=e11d48&color=fff`,
      createdAt: new Date().toISOString(),
    };

    profiles[newStudent.id] = newStudent;
    saveProfiles(profiles);

    sessionStorage.setItem(SESSION_KEY, newStudent.id);
    localStorage.setItem(SESSION_KEY, newStudent.id);

    return newStudent;
  },

  async getCurrentStudent(): Promise<Student | null> {
    const studentId = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    if (!studentId) return null;

    const profiles = getStoredProfiles();
    return profiles[studentId] || DEFAULT_DEMO_STUDENT;
  },

  async updateStudentProfile(studentId: string, updates: Partial<Student>): Promise<Student> {
    const profiles = getStoredProfiles();
    const current = profiles[studentId] || DEFAULT_DEMO_STUDENT;

    const updated: Student = {
      ...current,
      ...updates,
      id: current.id,
      email: updates.email ? updates.email.trim().toLowerCase() : current.email,
    };

    profiles[studentId] = updated;
    saveProfiles(profiles);
    return updated;
  },

  async logoutStudent(): Promise<void> {
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
  },

  async resetPassword(email: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 400));
    return true;
  },
};
