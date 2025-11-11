# Yaren Matematik - Kurulum Rehberi

## Hızlı Başlangıç Kılavuzu

### 1. Supabase Kurulumu

#### a. Proje Oluştur
1. [Supabase](https://supabase.com) adresine gidin
2. "New Project" butonuna tıklayın
3. Proje ismini girin (örn: "yaren-matematik")
4. Güçlü bir veritabanı şifresi belirleyin
5. Bölge seçin ve "Create new project"e tıklayın

#### b. API Anahtarlarını Al
1. Proje ayarlarına gidin (Settings > API)
2. Şu değerleri kopyalayın:
   - `URL` (Project URL)
   - `anon/public` key

#### c. Veritabanını Kur
1. Supabase Dashboard'da "SQL Editor" bölümüne gidin
2. "New Query" butonuna tıklayın
3. `docs/database-schema.sql` dosyasının içeriğini kopyalayıp yapıştırın
4. "Run" butonuna tıklayın (bu adım tabloları oluşturur)
5. Aynı işlemi `docs/sample-data.sql` için tekrarlayın (bu adım örnek verileri ekler)

### 2. Projeyi Yapılandır

#### a. Environment Variables
`.env.local` dosyasını açın ve bilgilerinizi girin:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

#### b. Bağımlılıkları Yükle
```bash
npm install
```

#### c. Uygulamayı Çalıştır
```bash
npm run dev
```

Uygulama http://localhost:3000 adresinde çalışacaktır.

### 3. İlk Kullanım

1. Ana sayfaya gidin
2. "Kayıt Ol" butonuna tıklayın
3. Bilgilerinizi girin ve hesap oluşturun
4. Dashboard'a yönlendirileceksiniz
5. Bir ünite seçin ve öğrenmeye başlayın!

## Deployment (Vercel)

### Adım 1: GitHub'a Yükle
```bash
git add .
git commit -m "Initial commit"
git push origin master
```

### Adım 2: Vercel'e Deploy Et
1. [Vercel](https://vercel.com) hesabı oluşturun
2. "New Project" butonuna tıklayın
3. GitHub repository'nizi seçin
4. "Environment Variables" bölümüne şunları ekleyin:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
5. "Deploy" butonuna tıklayın

Deployment birkaç dakika sürecektir. Tamamlandığında size bir URL verilecektir.

## Sık Karşılaşılan Sorunlar

### Build Hatası Alıyorum
- TypeScript hatası: `npm run build` komutunu çalıştırarak hatayı kontrol edin
- Dependency hatası: `node_modules` klasörünü silin ve `npm install` komutunu tekrar çalıştırın

### Supabase'e Bağlanamıyorum
- Environment variables'ların doğru olduğundan emin olun
- `.env.local` dosyasında boşluk veya tırnak işareti olmadığından emin olun
- Development server'ı yeniden başlatın (`npm run dev`)

### Auth İşlemleri Çalışmıyor
- Supabase Dashboard'da "Authentication" > "URL Configuration" kontrol edin
- Localhost için: `http://localhost:3000` ve `http://localhost:3000/**`
- Production için: Gerçek domain'inizi ekleyin

### Google OAuth Kurulumu
1. Supabase Dashboard'da "Authentication" > "Providers" bölümüne gidin
2. "Google" provider'ını bulun ve "Enable" butonuna tıklayın
3. Google Cloud Console'da yeni bir proje oluşturun:
   - [Google Cloud Console](https://console.cloud.google.com/) adresine gidin
   - "Create Project" butonuna tıklayın
   - Proje ismini girin ve oluşturun
4. OAuth 2.0 Credentials oluşturun:
   - "APIs & Services" > "Credentials" bölümüne gidin
   - "Create Credentials" > "OAuth client ID" seçin
   - Application type: "Web application"
   - Authorized redirect URIs: `https://your-project.supabase.co/auth/v1/callback`
   - "Create" butonuna tıklayın
5. Client ID ve Client Secret'i kopyalayın
6. Supabase Dashboard'a geri dönün ve Google provider ayarlarına yapıştırın:
   - Client ID (for OAuth)
   - Client Secret (for OAuth)
7. "Save" butonuna tıklayın
8. Artık login ve signup sayfalarında "Google ile Giriş Yap" butonunu kullanabilirsiniz!

### Sorular Görünmüyor
- `docs/sample-data.sql` dosyasını çalıştırdığınızdan emin olun
- Supabase SQL Editor'de veri olup olmadığını kontrol edin:
  ```sql
  SELECT * FROM units;
  SELECT * FROM questions LIMIT 10;
  ```

## Ekstra Özellikler

### Yeni Soru Ekleme
Supabase SQL Editor'de:

```sql
INSERT INTO questions (unit_id, question_type, question_text, options, correct_answer, explanation, difficulty, points)
SELECT id, 'multiple_choice',
'Soru metni buraya',
ARRAY['Seçenek 1', 'Seçenek 2', 'Seçenek 3', 'Seçenek 4'],
'Doğru cevap',
'Açıklama',
'easy', 10
FROM units WHERE unit_number = 1;
```

### Yeni Ünite Ekleme
```sql
INSERT INTO units (unit_number, title, description, icon, color, order_index)
VALUES (7, 'Yeni Ünite', 'Açıklama', 'icon-name', 'bg-gradient-to-r from-purple-500 to-pink-500', 7);
```

## Destek

Sorun yaşıyorsanız:
1. README.md dosyasını okuyun
2. GitHub'da issue açın
3. Supabase ve Vercel dökümantasyonlarını kontrol edin

---

Kolay gelsin! 🎉
