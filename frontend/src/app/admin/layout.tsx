import AdminDashboardLayout from '@/components/layouts/adminLayout';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminDashboardLayout>{children}</AdminDashboardLayout>;
}
