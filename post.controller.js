import { mockPosts } from "./data-access/mock-posts.js";

export const getAllPosts = () => {
  return mockPosts;
};

export const getPostById = (id) => {
  return mockPosts.find((post) => post.id === id);
};
