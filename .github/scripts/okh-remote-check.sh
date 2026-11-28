# appended after okh-common.sh — read only
echo "Сайт: $OKH_D"
echo "Файлов: $(find "$OKH_D" -type f | wc -l), размер: $(du -sh "$OKH_D" | cut -f1)"
echo "PHP: $(php -r 'echo PHP_VERSION;' 2>/dev/null || echo нет)"
echo "tar: $(tar --version | head -1)"
echo "Место в домашней папке: $(df -h "$HOME" | awk 'NR==2{print $4}') свободно"
echo "Последний бэкап деплоя: $(cat "$OKH_W/last-backup" 2>/dev/null || echo нет)"
echo "Крупные папки:"; (cd "$OKH_D" && du -sh -- */ 2>/dev/null | sort -h | tail -8)
