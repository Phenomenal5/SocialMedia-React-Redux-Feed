import { ADD_POST, LIKE_POST, DISLIKE_POST, ADD_COMMENT_TO_POST, MARK_NOTIFICATIONS_READ } from "./action"
import { seedPosts, seedUsers, seedNotifications } from "../data/seed"

const initialState = {
    posts: seedPosts,
    users: seedUsers,
    notifications: seedNotifications,
    loading: false,
    error: null,
}

// Return a new posts array with one post updated by id
const updatePost = (posts, id, updater) =>
    posts.map((post) => (post.id === id ? updater(post) : post))

export const postReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_POST:
            return { ...state, posts: [action.payload, ...state.posts] }
        case LIKE_POST:
            return {
                ...state,
                posts: updatePost(state.posts, action.payload, (p) => ({ ...p, likes: p.likes + 1 })),
            }
        case DISLIKE_POST:
            return {
                ...state,
                posts: updatePost(state.posts, action.payload, (p) => ({ ...p, dislikes: p.dislikes + 1 })),
            }
        case ADD_COMMENT_TO_POST:
            return {
                ...state,
                posts: updatePost(state.posts, action.payload.postId, (p) => ({
                    ...p,
                    comments: [...p.comments, action.payload.comment],
                })),
            }
        case MARK_NOTIFICATIONS_READ:
            return { ...state, notifications: state.notifications.map((n) => ({ ...n, read: true })) }
        default:
            return state
    }
}
