#!/data/data/com.termux/files/usr/bin/bash
# Run once, from the project folder:  bash setup-english.sh
# Creates the signing key, creates the GitHub repository, stores the key as secrets, and pushes.
set -e
cd "$(dirname "$0")"
REPO=codelearn_english
KEYDIR="$HOME/codelearn_english_key"

echo "== 1/5 Tools"
command -v keytool >/dev/null 2>&1 || pkg install -y openjdk-17
command -v git >/dev/null 2>&1 || pkg install -y git
command -v gh >/dev/null 2>&1 || pkg install -y gh

echo "== 2/5 Signing key"
if [ -f "$KEYDIR/release.keystore" ]; then
  echo "The key already exists in $KEYDIR, using it."
else
  mkdir -p "$KEYDIR"
  PASS=$(head -c 48 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' | head -c 20)
  echo "$PASS" > "$KEYDIR/password.txt"
  keytool -genkeypair -keystore "$KEYDIR/release.keystore" -alias "$REPO" -keyalg RSA -keysize 2048 -validity 10000 -storepass "$PASS" -keypass "$PASS" -dname "CN=CodeLearn English"
fi
PASS=$(cat "$KEYDIR/password.txt")

echo "== 3/5 GitHub repository"
git init -q 2>/dev/null || true
git checkout -q -b main 2>/dev/null || git branch -M main
git add -A
git commit -q -m "CodeLearn English: first version" || true
if ! gh repo view "$REPO" >/dev/null 2>&1; then
  gh repo create "$REPO" --public --source=. --remote=origin
fi
FULL=$(gh repo view "$REPO" --json nameWithOwner -q .nameWithOwner)

echo "== 4/5 Secrets (the key is stored in GitHub, never in the code)"
base64 -w0 "$KEYDIR/release.keystore" | gh secret set KEYSTORE_BASE64 --repo "$FULL"
gh secret set KEY_ALIAS --repo "$FULL" --body "$REPO"
gh secret set KEYSTORE_PASSWORD --repo "$FULL" --body "$PASS"
gh secret set KEY_PASSWORD --repo "$FULL" --body "$PASS"

echo "== 5/5 Push and build"
git push -u origin main
sleep 8
gh run watch --repo "$FULL" || true
echo
echo "DONE. IMPORTANT: back up the folder $KEYDIR (the key and its password)."
echo "If you lose it, new versions cannot be installed over the old app."
echo "Install codelearn_english.apk from: https://github.com/$FULL/releases/tag/latest"
