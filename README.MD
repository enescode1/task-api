# Görev Yönetim API

Node.js ve Express kullanılarak geliştirilmiş basit bir RESTful Görev Yönetim API'sidir.

## Özellikler

* Tüm görevleri listeleme
* Yeni görev oluşturma
* Görev silme
* Girdi doğrulama (validation)
* Bellek içi veri saklama (in-memory)
* Jest ve Supertest ile unit test

---

## Kullanılan Teknolojiler

* Node.js
* Express
* Jest
* Supertest

---

## Kurulum

Projeyi klonlayın:

```
git clone <repo-link>
cd task-api
```

Bağımlılıkları yükleyin:

```
npm install
```

---

## Uygulamayı Çalıştırma

Sunucuyu başlatmak için:

```
npm start
```

Uygulama şu adreste çalışacaktır:

```
http://localhost:3000
```

---

## API Endpoint'leri

### Tüm görevleri listeleme

**GET /tasks**

Örnek cevap:

```
[
  {
    "id": 1,
    "title": "Learn Node.js",
    "completed": false,
    "createdAt": "2026-02-13T10:00:00.000Z"
  }
]
```

---

### Yeni görev oluşturma

**POST /tasks**

İstek gövdesi:

```
{
  "title": "Yeni görev",
  "completed": false
}
```

* `title` alanı zorunludur
* `completed` alanı opsiyoneldir (varsayılan: false)

---

### Görev silme

**DELETE /tasks/:id**

Örnek cevap:

```
{
  "message": "Task deleted successfully"
}
```

---

## Testleri Çalıştırma

```
npm test
```

Test edilen endpoint'ler:

* GET /tasks
* POST /tasks

---

## Notlar

* Veriler veritabanında değil, uygulama belleğinde tutulmaktadır.
* Bu proje teknik değerlendirme (case study) amacıyla geliştirilmiştir.

---

## Yapay Zeka Kullanımı

Geliştirme sürecinde, en iyi uygulamalar ve küçük kod iyileştirmeleri için yapay zeka araçlarından destek alınmıştır.
Bu proje geliştirilirken ChatGPT'den;
- Express yapılandırması
- Test yazımı (Jest & Supertest)
konularında destek alınmıştır.