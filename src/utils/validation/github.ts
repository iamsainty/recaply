export function validateGithubUsername(username: string): string | null {
    const trimmedUsername = username.trim();
  
    if (!trimmedUsername) {
      return "Please enter your GitHub username.";
    }
  
    // GitHub username rules:
    // 1–39 characters, alphanumeric or hyphen.
    // Cannot start or end with a hyphen.
    // Cannot contain consecutive hyphens.
  
    const githubUsernameRegex =
      /^(?!-)(?!.*--)[a-zA-Z0-9-]{1,39}(?<!-)$/;
  
    if (!githubUsernameRegex.test(trimmedUsername)) {
      return "Please enter a valid GitHub username.";
    }
  
    return null;
  }