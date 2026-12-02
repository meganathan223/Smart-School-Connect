import User from "../models/User.js";

// Find a user using email
export function findByEmail(email) {
  return User.findOne({ email });
}

// Find a user and include password hash
export function findByEmailWithPassword(email) {
  return User.findOne({ email }).select("+password");
}

// Find user using MongoDB ID
export function findById(userId) {
  return User.findById(userId);
}

// Create a new user
export function createUser(userData) {
  return User.create(userData);
}

// Find students linked to a parent
export function findChildrenByParent(parentId) {
  return User.find({
    parentIds: parentId,
    role: "student",
    isActive: true,
  }).select("name email classId");
}
