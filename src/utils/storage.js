const USER_STORAGE_KEY = "rentOnlineUsers";
const AUTH_USER_KEY = "rentOnlineAuthUser";
const BOOKING_STORAGE_KEY = "rentOnlineBookings";

export const getStoredUsers = () => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(USER_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveUsers = (users) => {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users));
};

export const getStoredAuthUser = () => {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(AUTH_USER_KEY));
  } catch {
    return null;
  }
};

export const setAuthUser = (user) => {
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
};

export const clearAuthUser = () => {
  localStorage.removeItem(AUTH_USER_KEY);
};

export const getStoredBookings = () => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(BOOKING_STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export const saveBookings = (bookings) => {
  localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(bookings));
};

export const addBooking = (booking) => {
  const bookings = getStoredBookings();
  const nextBooking = { ...booking, id: Date.now() };
  bookings.push(nextBooking);
  saveBookings(bookings);
  return nextBooking;
};

export const getBookingsByUser = (email) => {
  return getStoredBookings().filter((booking) => booking.userEmail === email);
};

export const hasBookedProperty = (email, propertyId) => {
  return getStoredBookings().some(
    (booking) => booking.userEmail === email && booking.propertyId === Number(propertyId)
  );
};

export const isPropertyBooked = (propertyId) => {
  return getStoredBookings().some(
    (booking) => booking.propertyId === Number(propertyId)
  );
};

export const isPropertyBookedByOther = (email, propertyId) => {
  return getStoredBookings().some(
    (booking) => booking.propertyId === Number(propertyId) && booking.userEmail !== email
  );
};

export const findUserByEmail = (email) => {
  return getStoredUsers().find((user) => user.email === email);
};

export const addUser = (user) => {
  const users = getStoredUsers();
  users.push(user);
  saveUsers(users);
};
