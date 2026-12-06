
export const GITHUB_RECAP_QUERY = `
  query GitHubRecap($username: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $username) {
      login
      name
      avatarUrl
      url
      bio
      company
      location
      createdAt

      followers {
        totalCount
      }

      following {
        totalCount
      }

      repositories(
        first: 100
        ownerAffiliations: [OWNER]
        isFork: false
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        totalCount
        nodes {
          name
          nameWithOwner
          url
          description
          createdAt
          pushedAt
          stargazerCount
          forkCount

          primaryLanguage {
            name
          }

          languages(first: 10, orderBy: { field: SIZE, direction: DESC }) {
            edges {
              size
              node {
                name
              }
            }
          }
        }
      }

      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalIssueContributions
        totalPullRequestContributions
        totalPullRequestReviewContributions
        totalRepositoryContributions
        totalRepositoriesWithContributedCommits

        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }

        commitContributionsByRepository(maxRepositories: 3) {
          repository {
            nameWithOwner
            url
            stargazerCount
            forkCount
          }
          contributions {
            totalCount
          }
        }
      }
    }
  }
`;
