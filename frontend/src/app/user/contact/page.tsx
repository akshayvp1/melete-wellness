import type { Metadata } from 'next';
import ContacPage from '@/components/user/contact/contact';

export default function UserContact() {
  return (
   <div className="min-h-screen pt-7" style={{ backgroundColor: '#D5EDE5' }}>
      <ContacPage />
    </div>
  );
}