/* Настройки Cloudinary — сервиса, куда загружаются новые фото работ.
   Как получить эти значения — см. README.txt, раздел «ЗАГРУЗКА ФОТО ДРУГОМ».
   Пока вместо cloudName стоит заглушка, галерея просто показывает фото из assets/images. */
window.CLOUDINARY = {
  cloudName: 'iukp9gld',   // имя аккаунта (Dashboard → Cloud name)
  // имя upload preset НЕ хранится здесь (файл виден всем) — оно зашифровано паролем в upload.html
  tag: 'okgallery'                      // метка, по которой галерея находит фото
};
