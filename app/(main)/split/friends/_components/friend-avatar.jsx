/* eslint-disable @next/next/no-img-element */

/**
 * Small avatar for a friend.
 *
 * Uses a plain <img> rather than next/image on purpose: Clerk serves avatars
 * from img.clerk.com, and next/image would need that host allow-listed in
 * next.config.ts. Not worth widening the remote-image config for a 32px icon.
 */
export function FriendAvatar({ user, size = 36 }) {
  const label = user?.name || user?.email || "?";
  const initials = label
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  // A stable hue per person, so the same friend keeps the same colour.
  let hue = 0;
  for (const ch of label) hue = (hue * 31 + ch.charCodeAt(0)) % 360;

  if (user?.imageUrl) {
    return (
      <img
        src={user.imageUrl}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="avatar-tint flex shrink-0 items-center justify-center rounded-full font-bold"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(9, Math.round(size * 0.36)),
        "--h": hue,
      }}
    >
      {initials || "?"}
    </div>
  );
}

export default FriendAvatar;
