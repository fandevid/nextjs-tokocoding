"use client";

import { useEffect } from "react";

const whatsappNumber = "6287786537319";
const siteUrl = "https://tokocoding.my.id";

export default function Home() {
  useEffect(() => {
    const year = document.getElementById("year");
    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    if (year) year.textContent = new Date().getFullYear().toString();

    const handleMenuClick = () => {
      if (!navMenu || !menuBtn) return;

      navMenu.classList.toggle("open");
      const icon = menuBtn.querySelector("i");

      if (icon) {
        icon.className = navMenu.classList.contains("open")
          ? "fa-solid fa-xmark"
          : "fa-solid fa-bars";
      }
    };

    const closeMenu = () => {
      if (!navMenu || !menuBtn) return;

      navMenu.classList.remove("open");
      const icon = menuBtn.querySelector("i");
      if (icon) icon.className = "fa-solid fa-bars";
    };

    menuBtn?.addEventListener("click", handleMenuClick);
    navMenu?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    return () => {
      menuBtn?.removeEventListener("click", handleMenuClick);
      navMenu?.querySelectorAll("a").forEach((link) => {
        link.removeEventListener("click", closeMenu);
      });
    };
  }, []);
const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Jasa Pembuatan Website Bisnis dan UMKM",
    alternateName: [
      "Jasa Buat Website",
      "Jasa Website UMKM",
      "Jasa Landing Page Bisnis",
      "Jasa Website Custom",
      "Toko Coding",
      "TokoCoding"
    ],
    provider: {
      "@type": "LocalBusiness",
      name: "Toko Coding",
      url: siteUrl,
      telephone: "+6287786537319"
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia"
    },
    serviceType: [
      "Pembuatan website bisnis",
      "Pembuatan landing page UMKM",
      "Pembuatan company profile",
      "Pembuatan katalog produk",
      "Pembuatan website custom",
      "Optimasi tombol WhatsApp"
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Paket Website Landing Page UMKM",
        price: "270000",
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
        url: siteUrl
      },
      {
        "@type": "Offer",
        name: "Paket Website Bisnis Profesional",
        price: "899000",
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
        url: siteUrl
      },
      {
        "@type": "Offer",
        name: "Paket Website Custom Bisnis",
        price: "2000000",
        priceCurrency: "IDR",
        availability: "https://schema.org/InStock",
        url: siteUrl
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd),
        }}
      />

<div className="top-announcement">
        <i className="fa-solid fa-bolt" /> Promo UMKM: jasa pembuatan website bisnis siap pakai, gratis hosting, dan langsung terhubung WhatsApp.
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#home" className="brand" aria-label="Toko Coding Home">
            <div className="brand-icon">
              <i className="fa-solid fa-code" />
            </div>
            Toko <span>Coding</span>
          </a>

          <nav className="nav-menu" id="navMenu" aria-label="Navigasi utama">
            <a href="#fitur">Fitur</a>
            <a href="#cara-kerja">Cara Kerja</a>
            <a href="#portofolio">Portofolio</a>
            <a href="#paket">Paket Harga</a>
            <a href="#testimoni">Testimoni</a>
            <a href="#faq">FAQ</a>
          </nav>

          <a className="nav-cta" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener">
            <i className="fa-brands fa-whatsapp" /> Konsultasi
          </a>

          <button className="mobile-menu-btn" id="menuBtn" aria-label="Buka menu">
            <i className="fa-solid fa-bars" />
          </button>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <i className="fa-solid fa-star" /> Jasa Website, Landing Page & Web UMKM
              </div>

              <h1>Toko Coding - Jasa Pembuatan Website Bisnis, Landing Page & Web UMKM</h1>

              <p>
                Butuh jasa buat website untuk bisnis? Toko Coding membantu UMKM membuat landing page, company profile,
                katalog produk, dan custom website yang cepat, mobile friendly, SEO basic, serta langsung terhubung ke WhatsApp.
              </p>

              <div className="hero-actions">
                <a
                  className="btn-primary"
                  href={`https://wa.me/${whatsappNumber}?text=Halo%20TokoCoding%2C%20saya%20mau%20bikin%20website%20sekarang`}
                  target="_blank"
                  rel="noopener"
                >
                  <i className="fa-brands fa-whatsapp" /> Bikin Web Sekarang
                </a>

                <a className="btn-secondary" href="#paket">
                  <i className="fa-solid fa-tags" /> Lihat Paket Promo
                </a>
              </div>

              <div className="trust-list" aria-label="Keunggulan TokoCoding">
                <span><i className="fa-solid fa-check-circle" /> 100% Anti Ribet</span>
                <span><i className="fa-solid fa-check-circle" /> Skor PageSpeed 90+</span>
                <span><i className="fa-solid fa-check-circle" /> Integrasi WhatsApp</span>
              </div>
            </div>

            <div className="hero-card">
              <img
                className="hero-image"
                src="https://www.nrhosting.com/wp-content/uploads/2021/01/Web-Servers.png"
                alt="Tim TokoCoding membuat website profesional untuk UMKM"
              />
              <div className="floating-badge badge-one">
                <i className="fa-solid fa-rocket" /> Web Cepat Jadi
              </div>
              <div className="floating-badge badge-two">
                <i className="fa-solid fa-chart-line" /> Fokus Konversi
              </div>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Social proof TokoCoding">
          <div className="container stats-grid">
            <div className="stat-card"><strong>500+</strong><span>UMKM Terbantu</span></div>
            <div className="stat-card"><strong>99%</strong><span>Skor PageSpeed</span></div>
            <div className="stat-card"><strong>Rp 0</strong><span>Biaya Hosting Promo</span></div>
            <div className="stat-card"><strong>24/7</strong><span>Support Aman</span></div>
          </div>
        </section>

        <section id="fitur">
          <div className="container">
            <div className="section-head">
              <div className="section-label">Fitur Website</div>
              <h2>Jasa Pembuatan Website yang Dicari Pelanggan Bisnis dan UMKM</h2>
              <p>
                Kami tidak hanya membuat tampilan bagus. Struktur halaman, keyword bisnis, tombol CTA, kecepatan, SEO basic, dan alur WhatsApp disusun agar pengunjung lebih mudah berubah menjadi calon pembeli.
              </p>
            </div>

            <div className="features-grid">
              <Feature icon="fa-solid fa-mobile-screen-button" color="icon-green" title="Mobile Friendly">
                Tampilan nyaman dibuka lewat HP, tablet, dan desktop agar calon pelanggan tetap mudah melihat produk atau jasa Anda.
              </Feature>
              <Feature icon="fa-solid fa-gauge-high" color="icon-blue" title="Super Cepat">
                Website dibuat ringan, rapi, dan dioptimalkan agar loading cepat untuk mendukung iklan dan SEO.
              </Feature>
              <Feature icon="fa-brands fa-whatsapp" color="icon-purple" title="WhatsApp Conversion">
                Tombol WhatsApp, CTA, dan pesan otomatis disiapkan agar pengunjung bisa langsung menghubungi bisnis Anda.
              </Feature>
              <Feature icon="fa-solid fa-magnifying-glass-chart" color="icon-orange" title="SEO Basic">
                Struktur heading, meta title, meta description, FAQ schema, dan internal link disusun untuk membantu crawling Google.
              </Feature>
              <Feature icon="fa-solid fa-palette" color="icon-pink" title="Desain Menarik">
                Warna, icon, foto, layout, dan elemen visual dibuat hidup agar brand terlihat profesional dan dipercaya.
              </Feature>
              <Feature icon="fa-solid fa-shield-halved" color="icon-yellow" title="Aman & Anti Ribet">
                Setup dibuat praktis, aman, dan mudah digunakan. Cocok untuk UMKM yang ingin langsung promosi tanpa pusing teknis.
              </Feature>
            </div>
          </div>
        </section>

        <section className="process" id="cara-kerja">
          <div className="container">
            <div className="section-head">
              <div className="section-label">Cara Kerja</div>
              <h2>Proses Jasa Buat Website yang Simpel dan Jelas</h2>
              <p>
                Dari konsultasi sampai website siap dipakai, semua dibuat terarah agar Anda tidak bingung menyiapkan kebutuhan bisnis.
              </p>
            </div>

            <div className="steps-grid">
              <Step number="1" title="Konsultasi">Ceritakan bisnis, target pelanggan, produk, jasa, dan kebutuhan halaman website.</Step>
              <Step number="2" title="Rancang Konten">Kami bantu susun struktur, copywriting, CTA, foto, warna, dan alur WhatsApp.</Step>
              <Step number="3" title="Build Website">Website dibuat responsif, cepat, SEO basic, dan cocok untuk promosi iklan.</Step>
              <Step number="4" title="Online & Support">Website dipublish, dites, lalu Anda bisa langsung pakai untuk promosi bisnis.</Step>
            </div>
          </div>
        </section>

        <section id="portofolio">
          <div className="container">
            <div className="section-head">
              <div className="section-label">Portofolio</div>
              <h2>Portofolio Jasa Website, Landing Page, dan Custom Web</h2>
              <p>Berikut contoh tampilan project. Gambar masih memakai link placeholder dan bisa diganti dengan screenshot website asli Anda nanti.</p>
            </div>

            <div className="portfolio-grid">
              <Portfolio
                image="https://img.magnific.com/free-vector/online-grocery-store-app-template_23-2150208515.jpg?semt=ais_hybrid&w=740&q=80"
                category="Landing Page UMKM"
                title="Website Toko Online"
                description="Halaman promosi produk dengan CTA WhatsApp, katalog singkat, dan testimoni pelanggan."
                duration="3 Hari"
                link="https://tokofand.my.to"
              />
              <Portfolio
                image="https://ik.imagekit.io/tokoku/testing/1001440487_bvKZfMRMBX.webp"
                category="Company Profile"
                title="Website Profil Bisnis"
                description="Website profesional untuk membangun kepercayaan, menampilkan layanan, dan kontak bisnis."
                duration="5 Hari"
                link="https://arfan.my.to"
              />
              <Portfolio
                image="https://cdn.dribbble.com/userupload/47575088/file/4b3cdd5d7511bc1c1b47f86a9382fba1.webp?crop=0x0-2400x1800&format=webp&resize=400x300&vertical=center"
                category="Custom Website"
                title="Website Custom Bisnis"
                description="Website khusus sesuai kebutuhan, mulai dari dashboard, form order, sampai sistem sederhana."
                duration="7 Hari"
                link="https://fandevid.github.io/WMS/"
              />
            </div>
          </div>
        </section>

        <section id="paket">
          <div className="container">
            <div className="section-head">
              <div className="section-label">Paket Harga</div>
              <h2>Paket Harga Jasa Pembuatan Website untuk Bisnis dan UMKM</h2>
              <p>Mulai dari landing page simpel sampai website custom. Semua paket bisa dikonsultasikan dulu agar sesuai kebutuhan bisnis Anda.</p>
            </div>

            <div className="pricing-grid">
              <Pricing
                icon="fa-solid fa-seedling"
                color="icon-green"
                title="Paket 1"
                price="Rp270rb"
                desc="Cocok untuk UMKM yang ingin punya halaman promosi sederhana, cepat online, dan langsung terhubung ke WhatsApp."
                text="Halo%20TokoCoding%2C%20saya%20tertarik%20Paket%201%20Rp270rb"
                items={[
                  "Landing page sederhana",
                  "Gratis domain my.id",
                  "Tombol WhatsApp langsung chat",
                  "Mobile friendly",
                  "SEO basic",
                ]}
              />

              <Pricing
                popular
                icon="fa-solid fa-building"
                color="icon-blue"
                title="Paket 2"
                price="Rp899rb"
                desc="Cocok untuk bisnis yang butuh tampilan lebih profesional, section lebih lengkap, dan struktur promosi yang lebih meyakinkan."
                text="Halo%20TokoCoding%2C%20saya%20tertarik%20Paket%202%20Rp899rb"
                items={[
                  "Website bisnis lebih lengkap",
                  "Section layanan, profil, testimoni, dan FAQ",
                  "Desain lebih premium dan hidup",
                  "Integrasi WhatsApp CTA",
                  "Optimasi kecepatan dan SEO basic",
                ]}
              />

              <Pricing
                icon="fa-solid fa-laptop-code"
                color="icon-purple"
                title="Paket 3"
                price="Rp2jt"
                desc="Cocok untuk kebutuhan custom seperti katalog produk, form order, dashboard sederhana, sistem booking, atau fitur khusus lainnya."
                text="Halo%20TokoCoding%2C%20saya%20tertarik%20Paket%203%20Rp2jt"
                items={[
                  "Website custom sesuai kebutuhan",
                  "Bisa request fitur khusus",
                  "Struktur halaman lebih fleksibel",
                  "Cocok untuk bisnis yang ingin naik level",
                  "Konsultasi alur sistem dan tampilan",
                ]}
              />
            </div>

            <div className="pricing-note">
              <i className="fa-solid fa-circle-info" /> Harga dapat menyesuaikan jika ada request tambahan seperti halaman ekstra,
              fitur custom, dashboard, katalog produk, atau integrasi khusus.
            </div>
          </div>
        </section>

        <section id="testimoni">
          <div className="container">
            <div className="section-head">
              <div className="section-label">Testimoni</div>
              <h2>Jasa Website yang Dipercaya Pemilik Bisnis dan UMKM</h2>
              <p>Review pelanggan membantu calon pembeli melihat bahwa website Anda dibuat secara profesional dan hasilnya jelas.</p>
            </div>

            <div className="testimonials-grid">
              <Review initial="A" name="Andi Pratama" role="Pemilik Toko Fashion">
                Website jadi terlihat lebih profesional. Tombol WhatsApp-nya jelas dan pelanggan lebih gampang tanya produk.
              </Review>
              <Review initial="S" name="Sinta Maharani" role="Owner Beauty Studio">
                Tampilannya hidup, cepat dibuka, dan cocok untuk promosi iklan. Prosesnya juga tidak ribet.
              </Review>
              <Review initial="R" name="Raka Wijaya" role="Konsultan Properti">
                Website profil bisnis kami jadi lebih meyakinkan. Struktur halaman rapi dan mudah dipahami pelanggan.
              </Review>
            </div>
          </div>
        </section>

        <section className="cta-banner">
          <div className="container">
            <div className="cta-box">
              <div>
                <h2>Siap Punya Website Bisnis yang Terlihat Profesional dan Mudah Ditemukan?</h2>
                <p>
                  Mulai dari landing page promosi, profil bisnis, sampai custom website.
                  Toko Coding bantu bikin website bisnis, landing page, dan custom website yang cepat, menarik, SEO friendly, dan siap diarahkan ke WhatsApp.
                </p>
              </div>
              <div>
                <a
                  className="btn-primary"
                  href={`https://wa.me/${whatsappNumber}?text=Halo%20TokoCoding%2C%20saya%20mau%20konsultasi%20paket%20website`}
                  target="_blank"
                  rel="noopener"
                >
                  <i className="fa-brands fa-whatsapp" /> Konsultasi Sekarang
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="layanan-seo">
          <div className="container">
            <div className="section-head">
              <div className="section-label">Layanan Populer</div>
              <h2>Layanan Website yang Sering Dicari Pemilik Bisnis</h2>
              <p>
                Toko Coding membantu bisnis yang sedang mencari jasa pembuatan website,
                jasa landing page, website UMKM, website toko online, company profile,
                dan custom website yang siap dipakai untuk promosi online.
              </p>
            </div>

            <div className="features-grid">
              <article className="feature-card">
                <div className="feature-icon icon-green">
                  <i className="fa-solid fa-bullhorn" />
                </div>
                <h3>Jasa Landing Page Iklan</h3>
                <p>
                  Cocok untuk promosi Meta Ads, Google Ads, TikTok Ads, dan campaign WhatsApp
                  agar calon pelanggan langsung paham penawaran bisnis Anda.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon icon-blue">
                  <i className="fa-solid fa-store" />
                </div>
                <h3>Website UMKM & Toko Online</h3>
                <p>
                  Cocok untuk jualan produk, katalog sederhana, profil usaha, daftar layanan,
                  testimoni, dan tombol chat WhatsApp langsung.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon icon-purple">
                  <i className="fa-solid fa-briefcase" />
                </div>
                <h3>Website Company Profile</h3>
                <p>
                  Cocok untuk bisnis jasa, personal brand, komunitas, lembaga, dan usaha lokal
                  yang ingin terlihat lebih profesional di Google.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon icon-orange">
                  <i className="fa-solid fa-code" />
                </div>
                <h3>Custom Website Bisnis</h3>
                <p>
                  Untuk kebutuhan khusus seperti form order, dashboard sederhana, katalog produk,
                  sistem booking, halaman event, atau fitur custom lainnya.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon icon-pink">
                  <i className="fa-solid fa-location-dot" />
                </div>
                <h3>Jasa Website Indonesia</h3>
                <p>
                  Melayani pembuatan website untuk bisnis di berbagai daerah Indonesia secara online,
                  mulai dari konsultasi, desain, revisi, sampai website siap dipakai.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon icon-yellow">
                  <i className="fa-solid fa-magnifying-glass" />
                </div>
                <h3>SEO Basic & Struktur Rapi</h3>
                <p>
                  Website disusun dengan title, meta description, heading, FAQ, struktur konten,
                  dan schema agar lebih mudah dipahami mesin pencari.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="container">
            <div className="section-head">
              <div className="section-label">FAQ</div>
              <h2>FAQ Jasa Pembuatan Website Toko Coding</h2>
              <p>Jawaban cepat untuk calon pelanggan sebelum mulai membuat website bersama TokoCoding.</p>
            </div>

            <div className="faq-grid">
              <Faq question="Apakah website sudah termasuk hosting?">
                Ya, untuk paket promo tersedia gratis hosting agar bisnis bisa mulai online tanpa ribet. Detail masa aktif dan ketentuan bisa dikonsultasikan melalui WhatsApp.
              </Faq>
              <Faq question="Apakah website bisa langsung terhubung ke WhatsApp?">
                Bisa. Tombol WhatsApp, CTA, dan format pesan otomatis akan disiapkan agar calon pelanggan mudah menghubungi Anda.
              </Faq>
              <Faq question="Bisa membuat website custom sesuai bisnis saya?">
                Bisa. Kami dapat membuat landing page, company profile, katalog produk, form order, dashboard sederhana, dan fitur custom lainnya.
              </Faq>
              <Faq question="Apakah website cocok untuk iklan?">
                Cocok. Struktur landing page dibuat dengan fokus konversi, mulai dari headline, benefit, social proof, CTA, testimoni, hingga FAQ.
              </Faq>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>Toko Coding</h3>
              <p>
                Jasa pembuatan website profesional untuk UMKM, landing page promosi, company profile, katalog produk, dan custom website bisnis.
                Cepat, aman, anti ribet, dan siap terhubung WhatsApp.
              </p>
              <div className="socials" aria-label="Media sosial TokoCoding">
                <a href="https://instagram.com/tokocoding" target="_blank" rel="noopener" aria-label="Instagram TokoCoding"><i className="fa-brands fa-instagram" /></a>
                <a href="https://tiktok.com/@tokocoding" target="_blank" rel="noopener" aria-label="TikTok TokoCoding"><i className="fa-brands fa-tiktok" /></a>
                <a href="https://x.com/tokocoding" target="_blank" rel="noopener" aria-label="X Twitter TokoCoding"><i className="fa-brands fa-x-twitter" /></a>
              </div>
            </div>

            <div>
              <h4>Menu</h4>
              <ul>
                <li><a href="#fitur">Fitur</a></li>
                <li><a href="#cara-kerja">Cara Kerja</a></li>
                <li><a href="#portofolio">Portofolio</a></li>
                <li><a href="#testimoni">Testimoni</a></li>
              </ul>
            </div>

            <div>
              <h4>Layanan</h4>
              <ul>
                <li>Landing Page UMKM</li>
                <li>Company Profile</li>
                <li>Custom Website</li>
                <li>Optimasi WhatsApp CTA</li>
              </ul>
            </div>

            <div>
              <h4>Kontak</h4>
              <ul>
                <li>Nama: Toko Coding</li>
                <li>WhatsApp: +62 877-8653-7319</li>
                <li>Instagram: @tokocoding</li>
                <li>TikTok: @tokocoding</li>
                <li>X/Twitter: @tokocoding</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© <span id="year" /> Toko Coding. All rights reserved.</p>
            <p>Jasa Website Profesional untuk Bisnis Indonesia.</p>
          </div>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={`https://wa.me/${whatsappNumber}?text=Halo%20TokoCoding%2C%20saya%20tertarik%20membuat%20website`}
        target="_blank"
        rel="noopener"
        aria-label="Chat WhatsApp TokoCoding"
      >
        <i className="fa-brands fa-whatsapp" />
      </a>
    </>
  );
}

function Feature({
  icon,
  color,
  title,
  children,
}: {
  icon: string;
  color: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="feature-card">
      <div className={`feature-icon ${color}`}>
        <i className={icon} />
      </div>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="step-card">
      <div className="step-number">{number}</div>
      <h3>{title}</h3>
      <p>{children}</p>
    </article>
  );
}

function Portfolio({
  image,
  category,
  title,
  description,
  duration,
  link,
}: {
  image: string;
  category: string;
  title: string;
  description: string;
  duration: string;
  link: string;
}) {
  return (
    <article className="portfolio-card">
      <img src={image} alt={title} />
      <div className="portfolio-body">
        <small>{category}</small>
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="project-meta">
          <span className="project-status"><i className="fa-solid fa-circle-check" /> Selesai</span>
          <span className="project-duration"><i className="fa-solid fa-clock" /> {duration}</span>
        </div>

        <a className="project-link" href={link} target="_blank" rel="noopener">
          <i className="fa-solid fa-arrow-up-right-from-square" /> Kunjungi Website
        </a>
      </div>
    </article>
  );
}

function Pricing({
  icon,
  color,
  title,
  price,
  desc,
  items,
  text,
  popular = false,
}: {
  icon: string;
  color: string;
  title: string;
  price: string;
  desc: string;
  items: string[];
  text: string;
  popular?: boolean;
}) {
  return (
    <article className={`pricing-card ${popular ? "popular" : ""}`}>
      {popular && <div className="pricing-badge">Paling Laris</div>}

      <div className={`pricing-icon ${color}`}>
        <i className={icon} />
      </div>

      <h3>{title}</h3>
      <p className="pricing-desc">{desc}</p>

      <div className="price">
        <strong>{price}</strong>
      </div>

      <ul className="pricing-list">
        {items.map((item) => (
          <li key={item}>
            <i className="fa-solid fa-check-circle" /> {item}
          </li>
        ))}
      </ul>

      <a
        className="pricing-btn"
        href={`https://wa.me/${whatsappNumber}?text=${text}`}
        target="_blank"
        rel="noopener"
      >
        <i className="fa-brands fa-whatsapp" /> Ambil {title}
      </a>
    </article>
  );
}

function Review({
  initial,
  name,
  role,
  children,
}: {
  initial: string;
  name: string;
  role: string;
  children: React.ReactNode;
}) {
  return (
    <article className="review-card">
      <p>&quot;{children}&quot;</p>
      
      <div className="review-person">
        <div className="avatar">{initial}</div>
        <div>
          <strong>{name}</strong>
          <span>{role}</span>
        </div>
      </div>
    </article>
  );
}

function Faq({
  question,
  children,
}: {
  question: string;
  children: React.ReactNode;
}) {
  return (
    <details>
      <summary>{question}</summary>
      <p>{children}</p>
    </details>
  );
}
