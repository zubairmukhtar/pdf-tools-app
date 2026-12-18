export const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "id", name: "Indonesian", flag: "🇮🇩" },
  { code: "ms", name: "Malay", flag: "🇲🇾" },
  { code: "da", name: "Danish", flag: "🇩🇰" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "nl", name: "Dutch", flag: "🇳🇱" },
  { code: "pl", name: "Polish", flag: "🇵🇱" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  { code: "sv", name: "Swedish", flag: "🇸🇪" },
  { code: "vi", name: "Vietnamese", flag: "🇻🇳" },
  { code: "tr", name: "Turkish", flag: "🇹🇷" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "uk", name: "Ukrainian", flag: "🇺🇦" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "th", name: "Thai", flag: "🇹🇭" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];
const languageStorageKey = "pdf-tools-language";
let clientLanguage: LanguageCode = "en";
let hasReadStoredLanguage = false;
const languageListeners = new Set<() => void>();

const translations: Partial<Record<LanguageCode, Record<string, string>>> = {
  fr: {
    Home: "Accueil", "All PDF Tools": "Tous les outils PDF", "Available soon": "Bientôt disponible",
    "Merge PDF": "Fusionner des PDF", "Compress PDF": "Compresser un PDF",
    "Merge & Edit": "Fusionner et modifier", "Optimize & Extract": "Optimiser et extraire",
    "Convert To PDF": "Convertir en PDF", "Convert From PDF": "Convertir depuis un PDF", "PDF Security": "Sécurité PDF",
    "Select language": "Choisir la langue", "Simple & Reliable PDF Tools": "Des outils PDF simples et fiables",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Vos outils PDF préférés au même endroit ! 100 % GRATUITS et faciles à utiliser !",
    "Fast and Flexible": "Rapide et flexible", "Cloud Instances from": "Serveurs cloud à partir de",
    "GET IT NOW": "ACHETER", "Choose Files": "Choisir des fichiers", "Convert to PDF": "Convertir en PDF",
    "Process PDF": "Traiter le PDF", "Processing...": "Traitement en cours...",
    "Rotate Left": "Pivoter à gauche", "Rotate Right": "Pivoter à droite",
    "Delete Selected": "Supprimer la sélection", "Restore Pages": "Restaurer les pages",
    "Loading PDF pages...": "Chargement des pages PDF...", "Save & Download": "Enregistrer et télécharger",
    "Add PDF files": "Ajouter des fichiers PDF", "No pages remain. Add another PDF to continue.": "Il ne reste aucune page. Ajoutez un autre PDF pour continuer.",
    "Close language selector": "Fermer le sélecteur de langue",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "La configuration du sélecteur cloud est incomplète. Configurez les clés publiques dans l’environnement de déploiement.",
    "Could not load the selected PDF from cloud storage.": "Impossible de charger le PDF sélectionné depuis le stockage cloud.",
    Selected: "sélectionné(s)", "Saving...": "Enregistrement...",
    "Please choose PDF files.": "Veuillez choisir des fichiers PDF.",
    "Keep at least one page in the PDF.": "Conservez au moins une page dans le PDF.",
    "Keep or select at least one page before downloading.": "Conservez ou sélectionnez au moins une page avant le téléchargement.",
  },
  id: {
    Home: "Beranda", "All PDF Tools": "Semua Alat PDF", "Available soon": "Segera tersedia",
    "Merge PDF": "Gabungkan PDF", "Compress PDF": "Kompres PDF",
    "Merge & Edit": "Gabung & Edit", "Optimize & Extract": "Optimalkan & Ekstrak",
    "Convert To PDF": "Konversi ke PDF", "Convert From PDF": "Konversi dari PDF", "PDF Security": "Keamanan PDF",
    "Select language": "Pilih bahasa", "Simple & Reliable PDF Tools": "Alat PDF Sederhana & Andal",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Alat PDF favorit Anda di satu tempat! 100% GRATIS dan mudah digunakan!",
    "Fast and Flexible": "Cepat dan Fleksibel", "Cloud Instances from": "Instans Cloud mulai",
    "GET IT NOW": "DAPATKAN SEKARANG", "Choose Files": "Pilih File", "Convert to PDF": "Konversi ke PDF",
    "Process PDF": "Proses PDF", "Processing...": "Memproses...",
    "Rotate Left": "Putar ke Kiri", "Rotate Right": "Putar ke Kanan",
    "Delete Selected": "Hapus yang Dipilih", "Restore Pages": "Pulihkan Halaman",
    "Loading PDF pages...": "Memuat halaman PDF...", "Save & Download": "Simpan & Unduh",
    "Add PDF files": "Tambah file PDF", "No pages remain. Add another PDF to continue.": "Tidak ada halaman tersisa. Tambahkan PDF lain untuk melanjutkan.",
    "Close language selector": "Tutup pemilih bahasa",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Penyiapan pemilih cloud belum lengkap. Atur kunci publik di lingkungan deployment.",
    "Could not load the selected PDF from cloud storage.": "Tidak dapat memuat PDF yang dipilih dari penyimpanan cloud.",
    Selected: "Dipilih", "Saving...": "Menyimpan...",
    "Please choose PDF files.": "Silakan pilih file PDF.",
    "Keep at least one page in the PDF.": "Simpan setidaknya satu halaman dalam PDF.",
    "Keep or select at least one page before downloading.": "Simpan atau pilih setidaknya satu halaman sebelum mengunduh.",
  },
  ms: {
    Home: "Utama", "All PDF Tools": "Semua Alat PDF", "Available soon": "Akan datang",
    "Select language": "Pilih bahasa", "Simple & Reliable PDF Tools": "Alat PDF Mudah & Boleh Dipercayai",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Alat PDF kegemaran anda di satu tempat! 100% PERCUMA dan mudah digunakan!",
    "Fast and Flexible": "Pantas dan Fleksibel", "Cloud Instances from": "Pelayan Awan dari",
    "GET IT NOW": "DAPATKANNYA", "Choose Files": "Pilih Fail", "Convert to PDF": "Tukar kepada PDF",
    "Process PDF": "Proses PDF", "Processing...": "Sedang diproses...",
    "Rotate Left": "Putar ke Kiri", "Rotate Right": "Putar ke Kanan",
    "Delete Selected": "Padam Pilihan", "Restore Pages": "Pulihkan Halaman",
    "Loading PDF pages...": "Memuatkan halaman PDF...", "Save & Download": "Simpan & Muat Turun",
    "Add PDF files": "Tambah fail PDF", "No pages remain. Add another PDF to continue.": "Tiada halaman yang tinggal. Tambah PDF lain untuk meneruskan.",
    "Close language selector": "Tutup pemilih bahasa",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Persediaan pemilih awan belum lengkap. Konfigurasikan kunci awam dalam persekitaran deployment.",
    "Could not load the selected PDF from cloud storage.": "Tidak dapat memuatkan PDF yang dipilih daripada storan awan.",
  },
  da: {
    Home: "Hjem", "All PDF Tools": "Alle PDF-værktøjer", "Available soon": "Kommer snart",
    "Select language": "Vælg sprog", "Simple & Reliable PDF Tools": "Enkle og pålidelige PDF-værktøjer",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Dine foretrukne PDF-værktøjer samlet ét sted! 100 % GRATIS og nemme at bruge!",
    "Fast and Flexible": "Hurtig og fleksibel", "Cloud Instances from": "Cloudservere fra",
    "GET IT NOW": "HENT NU", "Choose Files": "Vælg filer", "Convert to PDF": "Konvertér til PDF",
    "Process PDF": "Behandl PDF", "Processing...": "Behandler...",
    "Rotate Left": "Rotér til venstre", "Rotate Right": "Rotér til højre",
    "Delete Selected": "Slet valgte", "Restore Pages": "Gendan sider",
    "Loading PDF pages...": "Indlæser PDF-sider...", "Save & Download": "Gem og download",
    "Add PDF files": "Tilføj PDF-filer", "No pages remain. Add another PDF to continue.": "Der er ingen sider tilbage. Tilføj en anden PDF for at fortsætte.",
    "Close language selector": "Luk sprogvalg",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Opsætningen af cloudvælgeren er ufuldstændig. Konfigurer de offentlige nøgler i deploymiljøet.",
    "Could not load the selected PDF from cloud storage.": "Den valgte PDF kunne ikke indlæses fra cloudlageret.",
  },
  de: {
    Home: "Startseite", "All PDF Tools": "Alle PDF-Tools", "Available soon": "Demnächst verfügbar",
    "Merge PDF": "PDF zusammenführen", "Compress PDF": "PDF komprimieren",
    "Merge & Edit": "Zusammenführen und bearbeiten", "Optimize & Extract": "Optimieren und extrahieren",
    "Convert To PDF": "In PDF umwandeln", "Convert From PDF": "Aus PDF umwandeln", "PDF Security": "PDF-Sicherheit",
    "Select language": "Sprache auswählen", "Simple & Reliable PDF Tools": "Einfache und zuverlässige PDF-Tools",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Deine bevorzugten PDF-Tools an einem Ort! 100 % KOSTENLOS und einfach zu bedienen!",
    "Fast and Flexible": "Schnell und flexibel", "Cloud Instances from": "Cloud-Instanzen ab",
    "GET IT NOW": "JETZT HOLEN", "Choose Files": "Dateien auswählen", "Convert to PDF": "In PDF umwandeln",
    "Process PDF": "PDF verarbeiten", "Processing...": "Wird verarbeitet...",
    "Rotate Left": "Nach links drehen", "Rotate Right": "Nach rechts drehen",
    "Delete Selected": "Auswahl löschen", "Restore Pages": "Seiten wiederherstellen",
    "Loading PDF pages...": "PDF-Seiten werden geladen...", "Save & Download": "Speichern und herunterladen",
    "Add PDF files": "PDF-Dateien hinzufügen", "No pages remain. Add another PDF to continue.": "Keine Seiten mehr vorhanden. Füge eine weitere PDF hinzu, um fortzufahren.",
    "Close language selector": "Sprachauswahl schließen",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Die Einrichtung der Cloud-Auswahl ist unvollständig. Konfiguriere die öffentlichen Schlüssel in der Deployment-Umgebung.",
    "Could not load the selected PDF from cloud storage.": "Die ausgewählte PDF konnte nicht aus dem Cloud-Speicher geladen werden.",
    Selected: "ausgewählt", "Saving...": "Wird gespeichert...",
    "Please choose PDF files.": "Bitte wähle PDF-Dateien aus.",
    "Keep at least one page in the PDF.": "Behalte mindestens eine Seite im PDF.",
    "Keep or select at least one page before downloading.": "Behalte oder wähle mindestens eine Seite vor dem Download aus.",
  },
  es: {
    Home: "Inicio", "All PDF Tools": "Todas las herramientas PDF", "Available soon": "Próximamente",
    "Merge PDF": "Unir PDF", "Compress PDF": "Comprimir PDF",
    "Merge & Edit": "Unir y editar", "Optimize & Extract": "Optimizar y extraer",
    "Convert To PDF": "Convertir a PDF", "Convert From PDF": "Convertir desde PDF", "PDF Security": "Seguridad PDF",
    "Select language": "Seleccionar idioma", "Simple & Reliable PDF Tools": "Herramientas PDF sencillas y fiables",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "¡Tus herramientas PDF favoritas en un solo lugar! 100 % GRATIS y fáciles de usar.",
    "Fast and Flexible": "Rápido y flexible", "Cloud Instances from": "Servidores en la nube desde",
    "GET IT NOW": "OBTENER AHORA", "Choose Files": "Elegir archivos", "Convert to PDF": "Convertir a PDF",
    "Process PDF": "Procesar PDF", "Processing...": "Procesando...",
    "Rotate Left": "Girar a la izquierda", "Rotate Right": "Girar a la derecha",
    "Delete Selected": "Eliminar seleccionados", "Restore Pages": "Restaurar páginas",
    "Loading PDF pages...": "Cargando páginas PDF...", "Save & Download": "Guardar y descargar",
    "Add PDF files": "Añadir archivos PDF", "No pages remain. Add another PDF to continue.": "No quedan páginas. Añade otro PDF para continuar.",
    "Close language selector": "Cerrar selector de idioma",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "La configuración del selector en la nube está incompleta. Configura las claves públicas en el entorno de despliegue.",
    "Could not load the selected PDF from cloud storage.": "No se pudo cargar el PDF seleccionado desde el almacenamiento en la nube.",
    Selected: "seleccionados", "Saving...": "Guardando...",
    "Please choose PDF files.": "Elige archivos PDF.",
    "Keep at least one page in the PDF.": "Conserva al menos una página en el PDF.",
    "Keep or select at least one page before downloading.": "Conserva o selecciona al menos una página antes de descargar.",
  },
  it: {
    Home: "Home", "All PDF Tools": "Tutti gli strumenti PDF", "Available soon": "Disponibile a breve",
    "Select language": "Seleziona lingua", "Simple & Reliable PDF Tools": "Strumenti PDF semplici e affidabili",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "I tuoi strumenti PDF preferiti in un unico posto! 100% GRATUITI e facili da usare!",
    "Fast and Flexible": "Veloce e flessibile", "Cloud Instances from": "Server cloud da",
    "GET IT NOW": "ACQUISTA ORA", "Choose Files": "Scegli file", "Convert to PDF": "Converti in PDF",
    "Process PDF": "Elabora PDF", "Processing...": "Elaborazione...",
    "Rotate Left": "Ruota a sinistra", "Rotate Right": "Ruota a destra",
    "Delete Selected": "Elimina selezionati", "Restore Pages": "Ripristina pagine",
    "Loading PDF pages...": "Caricamento pagine PDF...", "Save & Download": "Salva e scarica",
    "Add PDF files": "Aggiungi file PDF", "No pages remain. Add another PDF to continue.": "Non ci sono più pagine. Aggiungi un altro PDF per continuare.",
    "Close language selector": "Chiudi selettore lingua",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "La configurazione del selettore cloud è incompleta. Configura le chiavi pubbliche nell'ambiente di distribuzione.",
    "Could not load the selected PDF from cloud storage.": "Impossibile caricare il PDF selezionato dallo spazio di archiviazione cloud.",
  },
  nl: {
    Home: "Home", "All PDF Tools": "Alle PDF-tools", "Available soon": "Binnenkort beschikbaar",
    "Select language": "Taal selecteren", "Simple & Reliable PDF Tools": "Eenvoudige en betrouwbare PDF-tools",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Je favoriete PDF-tools op één plek! 100% GRATIS en eenvoudig te gebruiken!",
    "Fast and Flexible": "Snel en flexibel", "Cloud Instances from": "Cloudservers vanaf",
    "GET IT NOW": "NU AAN DE SLAG", "Choose Files": "Bestanden kiezen", "Convert to PDF": "Converteren naar PDF",
    "Process PDF": "PDF verwerken", "Processing...": "Bezig met verwerken...",
    "Rotate Left": "Naar links draaien", "Rotate Right": "Naar rechts draaien",
    "Delete Selected": "Selectie verwijderen", "Restore Pages": "Pagina's herstellen",
    "Loading PDF pages...": "PDF-pagina's laden...", "Save & Download": "Opslaan en downloaden",
    "Add PDF files": "PDF-bestanden toevoegen", "No pages remain. Add another PDF to continue.": "Er zijn geen pagina's over. Voeg een andere PDF toe om door te gaan.",
    "Close language selector": "Taalselectie sluiten",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "De configuratie van de cloudkiezer is onvolledig. Stel de openbare sleutels in de deploymentomgeving in.",
    "Could not load the selected PDF from cloud storage.": "De geselecteerde PDF kon niet uit de cloudopslag worden geladen.",
  },
  pl: {
    Home: "Strona główna", "All PDF Tools": "Wszystkie narzędzia PDF", "Available soon": "Wkrótce dostępne",
    "Select language": "Wybierz język", "Simple & Reliable PDF Tools": "Proste i niezawodne narzędzia PDF",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Twoje ulubione narzędzia PDF w jednym miejscu! 100% DARMOWE i łatwe w użyciu!",
    "Fast and Flexible": "Szybko i elastycznie", "Cloud Instances from": "Serwery w chmurze od",
    "GET IT NOW": "KUP TERAZ", "Choose Files": "Wybierz pliki", "Convert to PDF": "Konwertuj do PDF",
    "Process PDF": "Przetwórz PDF", "Processing...": "Przetwarzanie...",
    "Rotate Left": "Obróć w lewo", "Rotate Right": "Obróć w prawo",
    "Delete Selected": "Usuń zaznaczone", "Restore Pages": "Przywróć strony",
    "Loading PDF pages...": "Wczytywanie stron PDF...", "Save & Download": "Zapisz i pobierz",
    "Add PDF files": "Dodaj pliki PDF", "No pages remain. Add another PDF to continue.": "Brak stron. Dodaj kolejny plik PDF, aby kontynuować.",
    "Close language selector": "Zamknij wybór języka",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Konfiguracja selektora chmurowego jest niekompletna. Skonfiguruj klucze publiczne w środowisku wdrożeniowym.",
    "Could not load the selected PDF from cloud storage.": "Nie udało się wczytać wybranego pliku PDF z chmury.",
  },
  pt: {
    Home: "Início", "All PDF Tools": "Todas as ferramentas PDF", "Available soon": "Em breve",
    "Select language": "Selecionar idioma", "Simple & Reliable PDF Tools": "Ferramentas PDF simples e confiáveis",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Suas ferramentas PDF favoritas em um só lugar! 100% GRÁTIS e fáceis de usar!",
    "Fast and Flexible": "Rápido e flexível", "Cloud Instances from": "Instâncias na nuvem a partir de",
    "GET IT NOW": "OBTENHA AGORA", "Choose Files": "Escolher arquivos", "Convert to PDF": "Converter para PDF",
    "Process PDF": "Processar PDF", "Processing...": "Processando...",
    "Rotate Left": "Girar para a esquerda", "Rotate Right": "Girar para a direita",
    "Delete Selected": "Excluir selecionados", "Restore Pages": "Restaurar páginas",
    "Loading PDF pages...": "Carregando páginas PDF...", "Save & Download": "Salvar e baixar",
    "Add PDF files": "Adicionar arquivos PDF", "No pages remain. Add another PDF to continue.": "Não restam páginas. Adicione outro PDF para continuar.",
    "Close language selector": "Fechar seletor de idioma",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "A configuração do seletor de nuvem está incompleta. Configure as chaves públicas no ambiente de implantação.",
    "Could not load the selected PDF from cloud storage.": "Não foi possível carregar o PDF selecionado do armazenamento na nuvem.",
  },
  sv: {
    Home: "Hem", "All PDF Tools": "Alla PDF-verktyg", "Available soon": "Kommer snart",
    "Select language": "Välj språk", "Simple & Reliable PDF Tools": "Enkla och pålitliga PDF-verktyg",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Dina favoritverktyg för PDF på ett ställe! 100 % GRATIS och enkla att använda!",
    "Fast and Flexible": "Snabbt och flexibelt", "Cloud Instances from": "Molninstanser från",
    "GET IT NOW": "SKAFFA NU", "Choose Files": "Välj filer", "Convert to PDF": "Konvertera till PDF",
    "Process PDF": "Bearbeta PDF", "Processing...": "Bearbetar...",
    "Rotate Left": "Rotera åt vänster", "Rotate Right": "Rotera åt höger",
    "Delete Selected": "Ta bort markerade", "Restore Pages": "Återställ sidor",
    "Loading PDF pages...": "Läser in PDF-sidor...", "Save & Download": "Spara och ladda ned",
    "Add PDF files": "Lägg till PDF-filer", "No pages remain. Add another PDF to continue.": "Inga sidor återstår. Lägg till en annan PDF för att fortsätta.",
    "Close language selector": "Stäng språkval",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Konfigurationen av molnväljaren är ofullständig. Ange de offentliga nycklarna i driftsmiljön.",
    "Could not load the selected PDF from cloud storage.": "Det gick inte att läsa in den valda PDF-filen från molnlagringen.",
  },
  vi: {
    Home: "Trang chủ", "All PDF Tools": "Tất cả công cụ PDF", "Available soon": "Sắp ra mắt",
    "Select language": "Chọn ngôn ngữ", "Simple & Reliable PDF Tools": "Công cụ PDF đơn giản và đáng tin cậy",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Các công cụ PDF yêu thích của bạn ở cùng một nơi! 100% MIỄN PHÍ và dễ sử dụng!",
    "Fast and Flexible": "Nhanh chóng và linh hoạt", "Cloud Instances from": "Máy chủ đám mây từ",
    "GET IT NOW": "DÙNG NGAY", "Choose Files": "Chọn tệp", "Convert to PDF": "Chuyển đổi sang PDF",
    "Process PDF": "Xử lý PDF", "Processing...": "Đang xử lý...",
    "Rotate Left": "Xoay trái", "Rotate Right": "Xoay phải",
    "Delete Selected": "Xóa mục đã chọn", "Restore Pages": "Khôi phục trang",
    "Loading PDF pages...": "Đang tải trang PDF...", "Save & Download": "Lưu và tải xuống",
    "Add PDF files": "Thêm tệp PDF", "No pages remain. Add another PDF to continue.": "Không còn trang nào. Thêm một tệp PDF khác để tiếp tục.",
    "Close language selector": "Đóng bộ chọn ngôn ngữ",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Thiết lập trình chọn đám mây chưa hoàn tất. Hãy định cấu hình các khóa công khai trong môi trường triển khai.",
    "Could not load the selected PDF from cloud storage.": "Không thể tải PDF đã chọn từ bộ nhớ đám mây.",
  },
  tr: {
    Home: "Ana Sayfa", "All PDF Tools": "Tüm PDF Araçları", "Available soon": "Yakında",
    "Select language": "Dil seçin", "Simple & Reliable PDF Tools": "Basit ve Güvenilir PDF Araçları",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Favori PDF araçlarınız tek yerde! Hepsi %100 ÜCRETSİZ ve kullanımı kolay!",
    "Fast and Flexible": "Hızlı ve Esnek", "Cloud Instances from": "Bulut sunucuları",
    "GET IT NOW": "HEMEN AL", "Choose Files": "Dosya Seç", "Convert to PDF": "PDF'ye Dönüştür",
    "Process PDF": "PDF'yi İşle", "Processing...": "İşleniyor...",
    "Rotate Left": "Sola Döndür", "Rotate Right": "Sağa Döndür",
    "Delete Selected": "Seçilenleri Sil", "Restore Pages": "Sayfaları Geri Yükle",
    "Loading PDF pages...": "PDF sayfaları yükleniyor...", "Save & Download": "Kaydet ve İndir",
    "Add PDF files": "PDF dosyaları ekle", "No pages remain. Add another PDF to continue.": "Sayfa kalmadı. Devam etmek için başka bir PDF ekleyin.",
    "Close language selector": "Dil seçiciyi kapat",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Bulut seçici kurulumu tamamlanmadı. Dağıtım ortamında herkese açık anahtarları yapılandırın.",
    "Could not load the selected PDF from cloud storage.": "Seçilen PDF bulut depolama alanından yüklenemedi.",
  },
  ru: {
    Home: "Главная", "All PDF Tools": "Все инструменты PDF", "Available soon": "Скоро появится",
    "Select language": "Выберите язык", "Simple & Reliable PDF Tools": "Простые и надёжные инструменты PDF",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Ваши любимые инструменты PDF в одном месте! 100% БЕСПЛАТНО и просто!",
    "Fast and Flexible": "Быстро и гибко", "Cloud Instances from": "Облачные серверы от",
    "GET IT NOW": "ПОЛУЧИТЬ", "Choose Files": "Выбрать файлы", "Convert to PDF": "Преобразовать в PDF",
    "Process PDF": "Обработать PDF", "Processing...": "Обработка...",
    "Rotate Left": "Повернуть влево", "Rotate Right": "Повернуть вправо",
    "Delete Selected": "Удалить выбранное", "Restore Pages": "Восстановить страницы",
    "Loading PDF pages...": "Загрузка страниц PDF...", "Save & Download": "Сохранить и скачать",
    "Add PDF files": "Добавить файлы PDF", "No pages remain. Add another PDF to continue.": "Страниц не осталось. Добавьте другой PDF, чтобы продолжить.",
    "Close language selector": "Закрыть выбор языка",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Настройка облачного выбора не завершена. Укажите общедоступные ключи в среде развертывания.",
    "Could not load the selected PDF from cloud storage.": "Не удалось загрузить выбранный PDF из облачного хранилища.",
  },
  uk: {
    Home: "Головна", "All PDF Tools": "Усі інструменти PDF", "Available soon": "Незабаром",
    "Select language": "Виберіть мову", "Simple & Reliable PDF Tools": "Прості та надійні інструменти PDF",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "Ваші улюблені інструменти PDF в одному місці! 100% БЕЗКОШТОВНО та просто!",
    "Fast and Flexible": "Швидко та гнучко", "Cloud Instances from": "Хмарні сервери від",
    "GET IT NOW": "ОТРИМАТИ", "Choose Files": "Вибрати файли", "Convert to PDF": "Перетворити на PDF",
    "Process PDF": "Обробити PDF", "Processing...": "Обробка...",
    "Rotate Left": "Повернути ліворуч", "Rotate Right": "Повернути праворуч",
    "Delete Selected": "Видалити вибране", "Restore Pages": "Відновити сторінки",
    "Loading PDF pages...": "Завантаження сторінок PDF...", "Save & Download": "Зберегти та завантажити",
    "Add PDF files": "Додати файли PDF", "No pages remain. Add another PDF to continue.": "Сторінок не залишилося. Додайте інший PDF, щоб продовжити.",
    "Close language selector": "Закрити вибір мови",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "Налаштування хмарного вибору не завершено. Налаштуйте публічні ключі в середовищі розгортання.",
    "Could not load the selected PDF from cloud storage.": "Не вдалося завантажити вибраний PDF із хмарного сховища.",
  },
  ar: {
    Home: "الرئيسية", "All PDF Tools": "جميع أدوات PDF", "Available soon": "قريبًا",
    "Select language": "اختر اللغة", "Simple & Reliable PDF Tools": "أدوات PDF بسيطة وموثوقة",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "أدوات PDF المفضلة لديك في مكان واحد! مجانية 100٪ وسهلة الاستخدام!",
    "Fast and Flexible": "سريع ومرن", "Cloud Instances from": "خوادم سحابية ابتداءً من",
    "GET IT NOW": "احصل عليه الآن", "Choose Files": "اختر الملفات", "Convert to PDF": "تحويل إلى PDF",
    "Process PDF": "معالجة PDF", "Processing...": "جارٍ المعالجة...",
    "Rotate Left": "تدوير لليسار", "Rotate Right": "تدوير لليمين",
    "Delete Selected": "حذف المحدد", "Restore Pages": "استعادة الصفحات",
    "Loading PDF pages...": "جارٍ تحميل صفحات PDF...", "Save & Download": "حفظ وتنزيل",
    "Add PDF files": "إضافة ملفات PDF", "No pages remain. Add another PDF to continue.": "لا توجد صفحات متبقية. أضف ملف PDF آخر للمتابعة.",
    "Close language selector": "إغلاق محدد اللغة",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "إعداد أداة اختيار الملفات السحابية غير مكتمل. اضبط المفاتيح العامة في بيئة النشر.",
    "Could not load the selected PDF from cloud storage.": "تعذر تحميل ملف PDF المحدد من التخزين السحابي.",
  },
  hi: {
    Home: "होम", "All PDF Tools": "सभी PDF टूल", "Available soon": "जल्द उपलब्ध",
    "Select language": "भाषा चुनें", "Simple & Reliable PDF Tools": "आसान और भरोसेमंद PDF टूल",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "आपके पसंदीदा PDF टूल एक ही जगह! 100% मुफ़्त और इस्तेमाल में आसान!",
    "Fast and Flexible": "तेज़ और लचीला", "Cloud Instances from": "क्लाउड सर्वर",
    "GET IT NOW": "अभी प्राप्त करें", "Choose Files": "फ़ाइलें चुनें", "Convert to PDF": "PDF में बदलें",
    "Process PDF": "PDF प्रोसेस करें", "Processing...": "प्रोसेस हो रहा है...",
    "Rotate Left": "बाएँ घुमाएँ", "Rotate Right": "दाएँ घुमाएँ",
    "Delete Selected": "चुने हुए हटाएँ", "Restore Pages": "पृष्ठ पुनर्स्थापित करें",
    "Loading PDF pages...": "PDF पृष्ठ लोड हो रहे हैं...", "Save & Download": "सहेजें और डाउनलोड करें",
    "Add PDF files": "PDF फ़ाइलें जोड़ें", "No pages remain. Add another PDF to continue.": "कोई पृष्ठ शेष नहीं है। जारी रखने के लिए एक और PDF जोड़ें।",
    "Close language selector": "भाषा चयन बंद करें",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "क्लाउड पिकर सेटअप अधूरा है। डिप्लॉयमेंट वातावरण में सार्वजनिक कुंजियाँ कॉन्फ़िगर करें।",
    "Could not load the selected PDF from cloud storage.": "चयनित PDF को क्लाउड स्टोरेज से लोड नहीं किया जा सका।",
  },
  th: {
    Home: "หน้าหลัก", "All PDF Tools": "เครื่องมือ PDF ทั้งหมด", "Available soon": "เร็วๆ นี้",
    "Select language": "เลือกภาษา", "Simple & Reliable PDF Tools": "เครื่องมือ PDF ที่ง่ายและเชื่อถือได้",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "เครื่องมือ PDF ที่คุณชื่นชอบในที่เดียว! ฟรี 100% และใช้งานง่าย!",
    "Fast and Flexible": "รวดเร็วและยืดหยุ่น", "Cloud Instances from": "เซิร์ฟเวอร์คลาวด์เริ่มต้น",
    "GET IT NOW": "รับเลย", "Choose Files": "เลือกไฟล์", "Convert to PDF": "แปลงเป็น PDF",
    "Process PDF": "ประมวลผล PDF", "Processing...": "กำลังประมวลผล...",
    "Rotate Left": "หมุนซ้าย", "Rotate Right": "หมุนขวา",
    "Delete Selected": "ลบรายการที่เลือก", "Restore Pages": "กู้คืนหน้า",
    "Loading PDF pages...": "กำลังโหลดหน้า PDF...", "Save & Download": "บันทึกและดาวน์โหลด",
    "Add PDF files": "เพิ่มไฟล์ PDF", "No pages remain. Add another PDF to continue.": "ไม่มีหน้าเหลือ เพิ่ม PDF อีกไฟล์เพื่อดำเนินการต่อ",
    "Close language selector": "ปิดตัวเลือกภาษา",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "การตั้งค่าตัวเลือกไฟล์บนคลาวด์ยังไม่สมบูรณ์ โปรดกำหนดค่าคีย์สาธารณะในสภาพแวดล้อมการปรับใช้",
    "Could not load the selected PDF from cloud storage.": "ไม่สามารถโหลด PDF ที่เลือกจากพื้นที่จัดเก็บบนคลาวด์ได้",
  },
  ko: {
    Home: "홈", "All PDF Tools": "모든 PDF 도구", "Available soon": "곧 제공 예정",
    "Select language": "언어 선택", "Simple & Reliable PDF Tools": "간편하고 신뢰할 수 있는 PDF 도구",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "즐겨 찾는 PDF 도구를 한곳에서! 100% 무료이며 사용하기 쉽습니다!",
    "Fast and Flexible": "빠르고 유연함", "Cloud Instances from": "클라우드 서버",
    "GET IT NOW": "지금 이용하기", "Choose Files": "파일 선택", "Convert to PDF": "PDF로 변환",
    "Process PDF": "PDF 처리", "Processing...": "처리 중...",
    "Rotate Left": "왼쪽으로 회전", "Rotate Right": "오른쪽으로 회전",
    "Delete Selected": "선택 항목 삭제", "Restore Pages": "페이지 복원",
    "Loading PDF pages...": "PDF 페이지 불러오는 중...", "Save & Download": "저장 및 다운로드",
    "Add PDF files": "PDF 파일 추가", "No pages remain. Add another PDF to continue.": "남은 페이지가 없습니다. 계속하려면 다른 PDF를 추가하세요.",
    "Close language selector": "언어 선택기 닫기",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "클라우드 선택기 설정이 완료되지 않았습니다. 배포 환경에서 공개 키를 구성하세요.",
    "Could not load the selected PDF from cloud storage.": "클라우드 저장소에서 선택한 PDF를 불러오지 못했습니다.",
  },
  ja: {
    Home: "ホーム", "All PDF Tools": "すべてのPDFツール", "Available soon": "近日公開",
    "Select language": "言語を選択", "Simple & Reliable PDF Tools": "シンプルで信頼できるPDFツール",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "お気に入りのPDFツールをひとつの場所に。すべて完全無料で簡単に使えます。",
    "Fast and Flexible": "高速で柔軟", "Cloud Instances from": "クラウドサーバー",
    "GET IT NOW": "今すぐ利用", "Choose Files": "ファイルを選択", "Convert to PDF": "PDFに変換",
    "Process PDF": "PDFを処理", "Processing...": "処理中...",
    "Rotate Left": "左に回転", "Rotate Right": "右に回転",
    "Delete Selected": "選択項目を削除", "Restore Pages": "ページを復元",
    "Loading PDF pages...": "PDFページを読み込み中...", "Save & Download": "保存してダウンロード",
    "Add PDF files": "PDFファイルを追加", "No pages remain. Add another PDF to continue.": "ページがありません。続行するには別のPDFを追加してください。",
    "Close language selector": "言語選択を閉じる",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "クラウドピッカーの設定が完了していません。デプロイ環境で公開キーを設定してください。",
    "Could not load the selected PDF from cloud storage.": "選択したPDFをクラウドストレージから読み込めませんでした。",
  },
  zh: {
    Home: "首页", "All PDF Tools": "所有 PDF 工具", "Available soon": "即将推出",
    "Select language": "选择语言", "Simple & Reliable PDF Tools": "简单可靠的 PDF 工具",
    "Your Favorite PDF Tools In One Place! All are 100% FREE and easy to use!": "您喜爱的 PDF 工具尽在一处！全部免费且易于使用！",
    "Fast and Flexible": "快速灵活", "Cloud Instances from": "云服务器起价",
    "GET IT NOW": "立即获取", "Choose Files": "选择文件", "Convert to PDF": "转换为 PDF",
    "Process PDF": "处理 PDF", "Processing...": "正在处理...",
    "Rotate Left": "向左旋转", "Rotate Right": "向右旋转",
    "Delete Selected": "删除所选项", "Restore Pages": "恢复页面",
    "Loading PDF pages...": "正在加载 PDF 页面...", "Save & Download": "保存并下载",
    "Add PDF files": "添加 PDF 文件", "No pages remain. Add another PDF to continue.": "没有剩余页面。请添加另一个 PDF 以继续。",
    "Close language selector": "关闭语言选择器",
    "Cloud picker setup is incomplete. Configure the public keys in the deployment environment.": "云端选择器尚未配置完成。请在部署环境中配置公开密钥。",
    "Could not load the selected PDF from cloud storage.": "无法从云存储加载所选 PDF。",
  },
};

export function translate(
  language: LanguageCode,
  text: string,
  values: Record<string, string | number> = {},
): string {
  const message = translations[language]?.[text] ?? text;
  return message.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    String(values[key] ?? placeholder),
  );
}

export function isLanguageCode(value: string): value is LanguageCode {
  return languages.some((language) => language.code === value);
}

export function getLanguageSnapshot(): LanguageCode {
  if (!hasReadStoredLanguage && typeof window !== "undefined") {
    hasReadStoredLanguage = true;
    try {
      const savedLanguage = window.localStorage.getItem(languageStorageKey);
      if (savedLanguage && isLanguageCode(savedLanguage)) clientLanguage = savedLanguage;
    } catch (error) {
      console.error("Could not read the saved language.", error);
    }
  }
  return clientLanguage;
}

export function getServerLanguageSnapshot(): LanguageCode {
  return "en";
}

export function subscribeToLanguage(listener: () => void): () => void {
  languageListeners.add(listener);
  function handleStorageChange(event: StorageEvent) {
    if (event.key !== languageStorageKey && event.key !== null) return;
    hasReadStoredLanguage = false;
    getLanguageSnapshot();
    languageListeners.forEach((notify) => notify());
  }
  window.addEventListener("storage", handleStorageChange);
  return () => {
    languageListeners.delete(listener);
    window.removeEventListener("storage", handleStorageChange);
  };
}

export function saveLanguage(language: LanguageCode): void {
  clientLanguage = language;
  hasReadStoredLanguage = true;
  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch (error) {
    console.error("Could not save the selected language.", error);
  }
  languageListeners.forEach((listener) => listener());
}
