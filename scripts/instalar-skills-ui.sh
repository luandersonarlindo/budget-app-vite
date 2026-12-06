#!/usr/bin/env bash
# Instala (ou reinstala) as skills de UX/UI do projeto em .claude/skills/.
# As pastas baixadas ficam fora do git (.gitignore) porque somam ~50 MB;
# este script é a fonte da verdade: cada repositório está fixado num commit.
#
# Uso: bash scripts/instalar-skills-ui.sh
set -euo pipefail

RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
DESTINO="$RAIZ/.claude/skills"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# nome-local | repositório | commit | pasta da skill dentro do repositório
SKILLS=(
  "taste-skill|Leonxlnx/taste-skill|952435f63acece7d2fcb4b4d3c1786c1c43603e0|skills/taste-skill"
  "impeccable|pbakaus/impeccable|89dd7ea1627fa5a68fc528212293fa9e46ee8972|.claude/skills/impeccable"
  "playwright-cli|microsoft/playwright-cli|dc5f4d5616ab5a28ded12fd7101a4d49bd59a820|skills/playwright-cli"
  "img2threejs|img2threejs/img2threejs|0c0c49bc168e648dbaf9c8c080474de0b3a941b6|."
  "awesome-design-md/design-md|VoltAgent/awesome-design-md|fcc70284932276d085f01ef9f83edde90b1258cb|design-md"
)

baixar() { # repo commit pasta
  git init -q "$3"
  git -C "$3" remote add origin "https://github.com/$1.git"
  git -C "$3" fetch -q --depth 1 origin "$2"
  git -C "$3" checkout -q FETCH_HEAD
}

for linha in "${SKILLS[@]}"; do
  IFS='|' read -r nome repo commit sub <<<"$linha"
  echo "→ $nome ($repo @ ${commit:0:7})"
  src="$TMP/$(echo "$repo" | tr / _)"
  [ -d "$src" ] || baixar "$repo" "$commit" "$src"
  rm -rf "${DESTINO:?}/$nome"
  mkdir -p "$DESTINO/$nome"
  # copia sem .git e sem testes/CI do repositório de origem
  tar -C "$src/$sub" --exclude=.git --exclude=.github --exclude=tests -cf - . | tar -C "$DESTINO/$nome" -xf -
done

# A skill do Playwright CLI chama o binário `playwright-cli`.
if ! command -v playwright-cli >/dev/null 2>&1; then
  echo "→ instalando @playwright/cli em ~/.local (sem sudo)"
  npm install -g --prefix "$HOME/.local" @playwright/cli@latest
fi

echo "Pronto. Skills em $DESTINO"
