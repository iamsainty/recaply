import { FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

import type { PlatformId } from "@/types/platform";

interface PlatformIconProps {
  platform: PlatformId;
}

export default function PlatformIcon({ platform }: PlatformIconProps) {
  const iconProps = {
    size: 25,
    "aria-hidden": true as const,
  };

  switch (platform) {
    case "github":
      return <FaGithub {...iconProps} />;

    case "leetcode":
      return <SiLeetcode {...iconProps} />;

    default:
      return null;
  }
}
