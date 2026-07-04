// All actions are pure and synchronous — the app runs fully in the browser
// with no backend, so it can be deployed anywhere (e.g. a portfolio site).

export const ADD_POST = "ADD_POST";
export const LIKE_POST = "LIKE_POST";
export const DISLIKE_POST = "DISLIKE_POST";
export const ADD_COMMENT_TO_POST = "ADD_COMMENT_TO_POST";
export const MARK_NOTIFICATIONS_READ = "MARK_NOTIFICATIONS_READ";

// Generate a unique id without a backend
const generateId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export const addPost = (content, image) => ({
  type: ADD_POST,
  payload: {
    id: generateId(),
    author: "You",
    content,
    image: image || null,
    likes: 0,
    dislikes: 0,
    comments: [],
    createdAt: new Date().toISOString(),
  },
});

export const likePost = (post) => ({ type: LIKE_POST, payload: post.id });

export const dislikePost = (post) => ({ type: DISLIKE_POST, payload: post.id });

export const addCommentToPost = (postId, comment) => ({
  type: ADD_COMMENT_TO_POST,
  payload: { postId, comment },
});

export const markNotificationsRead = () => ({ type: MARK_NOTIFICATIONS_READ });
