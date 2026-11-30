import { User } from '../types';

const CURRENT_USER_KEY = 'knowgap_current_user_v1';
const USERS_LIST_KEY = 'knowgap_registered_users_v1';

// Pre-seeded demo user
const DEFAULT_DEMO_USER: User & { passwordHash: string } = {
  id: 'user_demo_001',
  name: 'Nguyễn Văn Minh',
  email: 'demo@knowgap.ai',
  grade: 'Lớp 12',
  avatar: '🎓',
  createdAt: Date.now() - 86400000 * 7,
  passwordHash: '123456'
};

export const getStoredUsers = (): (User & { passwordHash: string })[] => {
  try {
    const raw = localStorage.getItem(USERS_LIST_KEY);
    if (raw) {
      const users = JSON.parse(raw);
      if (Array.isArray(users)) return users;
    }
  } catch (e) {
    console.warn('Error reading registered users:', e);
  }
  // Initialize with demo user
  const initial = [DEFAULT_DEMO_USER];
  try {
    localStorage.setItem(USERS_LIST_KEY, JSON.stringify(initial));
  } catch (e) {
    // ignore
  }
  return initial;
};

export const getCurrentUser = (): User | null => {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (raw) {
      return JSON.parse(raw) as User;
    }
  } catch (e) {
    console.warn('Error reading current user:', e);
  }
  return null;
};

export const setCurrentUser = (user: User | null): void => {
  try {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  } catch (e) {
    console.warn('Error saving current user:', e);
  }
};

export const loginUser = (email: string, password: string): { success: boolean; user?: User; error?: string } => {
  const trimmedEmail = email.trim().toLowerCase();
  const trimmedPass = password.trim();

  if (!trimmedEmail || !trimmedPass) {
    return { success: false, error: 'Vui lòng điền đầy đủ Email và Mật khẩu' };
  }

  const users = getStoredUsers();
  const matched = users.find(u => u.email.toLowerCase() === trimmedEmail);

  if (!matched) {
    return { success: false, error: 'Tài khoản không tồn tại. Vui lòng kiểm tra lại Email hoặc Đăng ký.' };
  }

  if (matched.passwordHash !== trimmedPass) {
    return { success: false, error: 'Mật khẩu không chính xác. Vui lòng thử lại.' };
  }

  const { passwordHash, ...userSafe } = matched;
  setCurrentUser(userSafe);
  return { success: true, user: userSafe };
};

export const registerUser = (
  name: string,
  email: string,
  password: string,
  grade: string = 'Lớp 12',
  avatar: string = '🎓'
): { success: boolean; user?: User; error?: string } => {
  const trimmedName = name.trim();
  const trimmedEmail = email.trim().toLowerCase();
  const trimmedPass = password.trim();

  if (!trimmedName || trimmedName.length < 2) {
    return { success: false, error: 'Họ và tên cần có ít nhất 2 ký tự' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return { success: false, error: 'Địa chỉ Email không đúng định dạng' };
  }

  if (trimmedPass.length < 6) {
    return { success: false, error: 'Mật khẩu cần tối thiểu 6 ký tự' };
  }

  const users = getStoredUsers();
  if (users.some(u => u.email.toLowerCase() === trimmedEmail)) {
    return { success: false, error: 'Email này đã được đăng ký tài khoản. Hãy Đăng nhập.' };
  }

  const newUser: User = {
    id: `user_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    name: trimmedName,
    email: trimmedEmail,
    grade,
    avatar,
    createdAt: Date.now()
  };

  const updatedUsers = [...users, { ...newUser, passwordHash: trimmedPass }];
  try {
    localStorage.setItem(USERS_LIST_KEY, JSON.stringify(updatedUsers));
  } catch (e) {
    console.warn('Could not save new user to localStorage:', e);
  }

  setCurrentUser(newUser);
  return { success: true, user: newUser };
};

export const logoutUser = (): void => {
  setCurrentUser(null);
};
