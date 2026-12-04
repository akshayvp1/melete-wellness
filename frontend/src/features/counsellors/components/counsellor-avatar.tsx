import Image from "next/image";
import { UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

interface CounsellorAvatarProps {
  name: string;
  photo: string | null;
  /** Rendered size in px (square). */
  size: number;
  isOnline?: boolean;
  priority?: boolean;
  className?: string;
}

/** Round, optimised photo with a fallback icon and optional online dot. */
export function CounsellorAvatar({
  name,
  photo,
  size,
  isOnline,
  priority,
  className,
}: CounsellorAvatarProps) {
  return (
    <div className={cn("relative shrink-0", className)} style={{ width: size, height: size }}>
      <div className="relative h-full w-full overflow-hidden rounded-full bg-brand-soft ring-1 ring-black/5">
        {photo ? (
          <Image
            src={photo}
            alt={name}
            fill
            sizes={`${size}px`}
            priority={priority}
            className="object-cover"
          />
        ) : (
          <UserRound className="absolute inset-0 m-auto h-1/2 w-1/2 text-brand/50" aria-hidden />
        )}
      </div>
      {isOnline && (
        <span
          className="absolute bottom-[6%] right-[6%] size-[18%] min-h-3 min-w-3 rounded-full border-2 border-white bg-green-500"
          title="Online now"
        />
      )}
    </div>
  );
}
