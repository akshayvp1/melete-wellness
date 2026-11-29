import AdminLoginClient from './AdminLoginClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin ‑ Admin Login',
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminLoginPage() {
  return <AdminLoginClient />;
}
