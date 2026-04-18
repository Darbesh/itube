import { mockStore } from "../store/mock-store.js";

export const getNotifications = (userId: string) =>
  mockStore.notifications.filter((notification) => notification.userId === userId);
