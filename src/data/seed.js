// Static seed data so the app runs fully client-side (no backend needed).
// This makes it easy to deploy to a portfolio where anyone can interact with it.

export const seedPosts = [
  {
    id: "1",
    author: "Sarah Kim",
    content: "Just shipped my first React + Redux project! 🚀 The state management finally clicked.",
    image: null,
    likes: 24,
    dislikes: 1,
    comments: [{ "1": "Congrats! That's a huge milestone 🎉" }, { "1": "Redux is so satisfying once it clicks" }],
    createdAt: "2025-06-30T09:00:00.000Z",
  },
  {
    id: "2",
    author: "Mike Turner",
    content: "Hot take: Tailwind CSS makes building responsive UIs 10x faster. Change my mind.",
    image: null,
    likes: 42,
    dislikes: 6,
    comments: [{ "2": "Totally agree, utility classes are the way" }],
    createdAt: "2025-07-01T14:30:00.000Z",
  },
  {
    id: "3",
    author: "Aisha Williams",
    content: "Working on a social media app for my portfolio. Feedback welcome! 💬",
    image: null,
    likes: 15,
    dislikes: 0,
    comments: [],
    createdAt: "2025-07-03T18:45:00.000Z",
  },
];

export const seedUsers = [
  { id: "1", username: "john_doe", name: "John Doe", bio: "Frontend developer & coffee enthusiast" },
  { id: "2", username: "sarah_k", name: "Sarah Kim", bio: "Designer. Loves clean UI." },
  { id: "3", username: "mike_dev", name: "Mike Turner", bio: "Building things with React & Redux" },
  { id: "4", username: "aisha_w", name: "Aisha Williams", bio: "Product manager | Book lover" },
];

export const seedNotifications = [
  { id: 1, type: "like", text: "Sarah Kim liked your post", time: "2m ago", read: false },
  { id: 2, type: "comment", text: 'Mike Turner commented: "Great work!"', time: "1h ago", read: false },
  { id: 3, type: "friend", text: "Aisha Williams started following you", time: "3h ago", read: false },
  { id: 4, type: "like", text: "John Doe liked your comment", time: "1d ago", read: true },
];
