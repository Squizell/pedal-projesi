#!/usr/bin/env bash
# Bisikletçi Pedal · Birleştirme betiği
# Dört kişinin sayfalarını tek bir "final" klasöründe toplar.
# Kullanım:  ./birlestir.sh
#
# final/ klasörü tek başına çalışır (ortak stil de içine kopyalanır);
# internete yüklemek için yalnızca final/ klasörünü yüklemeniz yeterlidir.
set -euo pipefail
cd "$(dirname "$0")"

rm -rf final
mkdir -p final/ortak

for klasor in 1-*/ 2-*/ 3-*/ 4-*/; do
  cp "$klasor"*.html final/
  cp "$klasor"*.js final/ 2>/dev/null || true
done
cp ortak/stil.css final/ortak/

# Rol klasörlerindeki yollar ("../final/..", "../ortak/..") final içinde düzeltilir.
for f in final/*.html; do
  sed -i 's#\.\./final/##g; s#\.\./ortak/#ortak/#g' "$f"
done

echo "Birleştirildi → final/"
ls -1 final
