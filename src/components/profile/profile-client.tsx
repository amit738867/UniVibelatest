
"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/use-auth";
import PhotoGrid from "./photo-grid";
import ProfileForm from "./profile-form";
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"


const initialPhotos = [
  { id: 1, url: "https://picsum.photos/seed/user/400/400", isVerified: true },
  { id: 2, url: "https://picsum.photos/seed/user2/400/400", isVerified: false },
  { id: 3, url: "https://picsum.photos/seed/user3/400/400", isVerified: false },
  { id: 4, url: "https://picsum.photos/seed/user4/400/400", isVerified: false },
];

export default function ProfileClient() {
  const { user } = useAuth();
  const [photos, setPhotos] = useState(initialPhotos);

  // Initialize with user data or fallbacks
  const [profileData, setProfileData] = useState({
    name: user?.displayName ?? "Alex Doe",
    age: 22,
    major: "Marketing",
    bio: "Just a student trying to navigate college life. I love exploring the city, trying new food spots, and spontaneous adventures. Looking for someone with a good sense of humor!",
    interests: ["Photography", "Traveling", "Foodie", "Concerts"],
  });
  
  const displayName = user?.displayName ?? profileData.name;
  const photoURL = user?.photoURL ?? `https://picsum.photos/seed/${displayName}/200/200`;

  const handleProfileUpdate = (newData: Partial<typeof profileData>) => {
    setProfileData(prev => ({...prev, ...newData}));
  }

  return (
      <div className="w-full h-full bg-background">
      {/* Banner Image */}
      <div className="relative w-full h-48">
        {/* <img 
          src="/sunset-banner.jpg" 
          alt="Profile Banner" 
          className="w-full h-full object-cover"
        /> */}
        {/* Centered Profile Photo */}
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
          <Avatar className="w-32 h-32 border-4 border-background">
            <AvatarImage src={user?.photoURL ?? "https://github.com/shadcn.png"} />
            <AvatarFallback>
              {user?.displayName?.[0] ?? 'U'}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Profile Content */}
      <div className="px-6 pt-20 pb-6 space-y-6">
        {/* Name and Education */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-semibold">
            {user?.displayName || 'Sophia'}, {user?.age || '28'}
          </h1>
          <p className="text-muted-foreground">
            {user?.education || "Master's in Psychology"}
          </p>
        </div>

        {/* About Me Section */}
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">About Me</h2>
          <p className="text-muted-foreground">
            Passionate about travel, reading, and exploring new cafes. 
            Looking for someone who enjoys a good conversation and shared adventures.
          </p>
        </div>

        {/* Interests Section */}
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Interests</h2>
          <div className="space-y-2">
            <InterestButton icon="📚" label="Reading" />
            <InterestButton icon="✈️" label="Travel" />
          </div>
        </div>
      </div>
    </div>
  );
}


function InterestButton({ icon, label }: { icon: string; label: string }) {
  return (
    <Button
      variant="ghost"
      className="w-full justify-between px-4 py-6 hover:bg-accent"
    >
      <span className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <span>{label}</span>
      </span>
      <ChevronRight className="h-4 w-4 text-muted-foreground" />
    </Button>
  );
}