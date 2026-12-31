#!/usr/bin/env bash
# Moves the pin of $PROJECT to $COMMIT, from its branch $BRANCH, in a pull request that merges itself.
# Used by .github/workflows/update-project-docs.yml.
set -euo pipefail

update_branch="project-docs/$PROJECT"
title="docs: update $PROJECT to $BRANCH at ${COMMIT:0:7}"

git update-index --cacheinfo "160000,$COMMIT,projects/$PROJECT"
if git diff --cached --quiet; then
  echo "$PROJECT is up to date."
  exit 0
fi

number=$(gh pr list --head "$update_branch" --state open --json number --jq '.[0].number // empty')
proposed=$(gh api "repos/$GITHUB_REPOSITORY/contents/projects/$PROJECT?ref=$update_branch" --jq .sha 2>/dev/null || true)

# Pushing again would restart a preview that is already building.
if [ -z "$number" ] || [ "$proposed" != "$COMMIT" ]; then
  git config user.name 'github-actions[bot]'
  git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
  git switch --quiet --create "$update_branch"
  git commit --quiet --message "$title"
  git push --force origin "$update_branch"
fi

body="Publishes https://github.com/visgl/$PROJECT/tree/$COMMIT at https://vis.gl/$PROJECT. This pull request merges once the Netlify deploy preview passes."
if [ -z "$number" ]; then
  url=$(gh pr create --base master --head "$update_branch" --title "$title" --body "$body")
  number=${url##*/}
else
  gh pr edit "$number" --title "$title" --body "$body"
fi

# `gh pr merge --auto` merges at once when no check is required, before the preview is built.
# This mutation returns an error instead.
id=$(gh pr view "$number" --json id --jq .id)
gh api graphql -f pullRequest="$id" -f query='
  mutation($pullRequest: ID!) {
    enablePullRequestAutoMerge(input: {pullRequestId: $pullRequest, mergeMethod: SQUASH}) {
      pullRequest { number }
    }
  }'
