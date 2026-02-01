# POWERFULL Gym - React Project

Bu proje, orijinal HTML/CSS/JS Sport Center projesinin React Library ile yeniden yapılandırılmış versiyonudur.

## 🏗️ Proje Yapısı

Her section ayrı bir Component olarak ele alınmış ve her section içinde en az 3 alt component bulunmaktadır.

```
src/
├── App.jsx
├── App.css
├── main.jsx
└── components/
    ├── Header/
    │   ├── Header.jsx (Ana Component)
    │   ├── Header.css
    │   ├── Logo.jsx
    │   ├── NavLinks.jsx
    │   ├── JoinButton.jsx
    │   └── MobileMenu.jsx
    │
    ├── Hero/
    │   ├── Hero.jsx (Ana Component)
    │   ├── Hero.css
    │   ├── HeroTitle.jsx
    │   ├── HeroDescription.jsx
    │   └── HeroButtons.jsx
    │
    ├── Stats/
    │   ├── Stats.jsx (Ana Component)
    │   ├── Stats.css
    │   ├── StatCard.jsx
    │   ├── StatNumber.jsx
    │   ├── StatLabel.jsx
    │   └── StatIcon.jsx
    │
    ├── Classes/
    │   ├── Classes.jsx (Ana Component)
    │   ├── Classes.css
    │   ├── SectionHeader.jsx
    │   ├── ClassTabs.jsx
    │   ├── ClassContent.jsx
    │   ├── ClassInfo.jsx
    │   ├── ClassSchedule.jsx
    │   └── ClassImage.jsx
    │
    ├── BMICalculator/
    │   ├── BMICalculator.jsx (Ana Component)
    │   ├── BMICalculator.css
    │   ├── BMIHeader.jsx
    │   ├── BMIForm.jsx
    │   ├── BMIInput.jsx
    │   ├── BMIResult.jsx
    │   └── BMIChart.jsx
    │
    ├── Trainers/
    │   ├── Trainers.jsx (Ana Component)
    │   ├── Trainers.css
    │   ├── TrainersHeader.jsx
    │   ├── TrainerCard.jsx
    │   ├── TrainerImage.jsx
    │   ├── TrainerInfo.jsx
    │   └── TrainerSocial.jsx
    │
    ├── Purchase/
    │   ├── Purchase.jsx (Ana Component)
    │   ├── Purchase.css
    │   ├── PurchaseHeader.jsx
    │   ├── ProductCard.jsx
    │   ├── ProductImage.jsx
    │   ├── ProductInfo.jsx
    │   └── ProductButton.jsx
    │
    ├── Reviews/
    │   ├── Reviews.jsx (Ana Component)
    │   ├── Reviews.css
    │   ├── ReviewsHeader.jsx
    │   ├── ReviewCard.jsx
    │   ├── ReviewerImage.jsx
    │   ├── ReviewerInfo.jsx
    │   └── ReviewText.jsx
    │
    ├── Contact/
    │   ├── Contact.jsx (Ana Component)
    │   ├── Contact.css
    │   ├── ContactHeader.jsx
    │   ├── ContactInfo.jsx
    │   ├── ContactItem.jsx
    │   ├── ContactForm.jsx
    │   ├── FormInput.jsx
    │   ├── FormTextarea.jsx
    │   └── SubmitButton.jsx
    │
    └── Footer/
        ├── Footer.jsx (Ana Component)
        ├── Footer.css
        ├── FooterLogo.jsx
        ├── FooterLinks.jsx
        ├── FooterSocial.jsx
        └── FooterCopyright.jsx
```

## 📦 Component Özeti

| Section | Ana Component | Alt Componentler |
|---------|---------------|------------------|
| Header | Header.jsx | Logo, NavLinks, JoinButton, MobileMenu |
| Hero | Hero.jsx | HeroTitle, HeroDescription, HeroButtons |
| Stats | Stats.jsx | StatCard, StatNumber, StatLabel, StatIcon |
| Classes | Classes.jsx | SectionHeader, ClassTabs, ClassContent, ClassInfo, ClassSchedule, ClassImage |
| BMI Calculator | BMICalculator.jsx | BMIHeader, BMIForm, BMIInput, BMIResult, BMIChart |
| Trainers | Trainers.jsx | TrainersHeader, TrainerCard, TrainerImage, TrainerInfo, TrainerSocial |
| Purchase | Purchase.jsx | PurchaseHeader, ProductCard, ProductImage, ProductInfo, ProductButton |
| Reviews | Reviews.jsx | ReviewsHeader, ReviewCard, ReviewerImage, ReviewerInfo, ReviewText |
| Contact | Contact.jsx | ContactHeader, ContactInfo, ContactItem, ContactForm, FormInput, FormTextarea, SubmitButton |
| Footer | Footer.jsx | FooterLogo, FooterLinks, FooterSocial, FooterCopyright |

## ✨ Özellikler

- **Responsive Tasarım:** Mobil uyumlu (576px ve altı için optimize)
- **BMI Hesaplayıcı:** Kullanıcının girdiği boy ve kiloya göre BMI değerini hesaplar
- **Dinamik İçerik:** "Our Classes" bölümünde tab'lara tıklandığında içerik değişir (useState hook)
- **Sayaç Animasyonu:** Stats bölümünde sayılar animasyonlu şekilde artar (useEffect + IntersectionObserver)
- **Hover Efektleri:** Eğitmen kartlarında ve ürün kartlarında hover animasyonları
- **Scroll Navbar:** Scroll esnasında navbar arka plan rengi değişir (useEffect + scroll event)
- **Form Yönetimi:** Contact formunda React state yönetimi

## 🚀 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build
```

## 🛠️ Kullanılan Teknolojiler

- React 18
- Vite
- CSS3 (Flexbox & Grid)
- Font Awesome Icons
- Google Fonts (Poppins)
