// frontend/src/app/page.js
import { redirect } from 'next/navigation'; // Import redirect from Next.js navigation

export default function HomePage() {
  // Immediately redirect to the login page when a user lands on the root URL
  redirect('/login');
  return null; // Component won't render anything after redirect
}