'use client';

import ProfileClient from '@/components/profile/profile-client';
import { Card } from "@/components/ui/card"


export default function ProfilePage() {
  return (
      <div className="container mx-auto max-w-4xl  px-2 sm:px-4 h-[82vh] overflow-y-auto">
          <ProfileClient />
      </div>
  );
}
