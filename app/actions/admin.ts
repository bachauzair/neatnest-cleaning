"use server";

import { redirect } from "next/navigation";
import { login, logout, isAuthenticated } from "../lib/auth";
import { 
  updateEnquiryStatus, 
  deleteEnquiry, 
  seedDemoData, 
  getAllEnquiries 
} from "../lib/db";
import type { EnquiryStatus } from "../lib/types";

export async function authenticate(data: FormData) {
  const username = data.get("username") as string;
  const password = data.get("password") as string;

  if (!username || !password) {
    return { error: "Please enter username and password" };
  }

  const success = await login(username, password);
  
  if (success) {
    redirect("/admin");
  } else {
    return { error: "Invalid credentials" };
  }
}

export async function signOut() {
  await logout();
  redirect("/admin/login");
}

export async function updateStatus(id: string, status: EnquiryStatus) {
  if (!(await isAuthenticated())) {
    return { error: "Unauthorized" };
  }
  
  const updated = await updateEnquiryStatus(id, status);
  if (!updated) {
    return { error: "Enquiry not found" };
  }
  
  return { success: true };
}

export async function removeEnquiry(id: string) {
  if (!(await isAuthenticated())) {
    return { error: "Unauthorized" };
  }
  
  const success = await deleteEnquiry(id);
  if (!success) {
    return { error: "Enquiry not found" };
  }
  
  return { success: true };
}

export async function seedData() {
  if (!(await isAuthenticated())) {
    return { error: "Unauthorized" };
  }
  
  await seedDemoData();
  return { success: true };
}
