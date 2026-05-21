import { useState } from "react";
import MovieCard from "./components/MovieCard";
import "./App.css";

const movies = [
  {
    id: 1,
    title: "The Avengers",
    year: 2012,
    genre: "Action / Superhero",
    poster: "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg",
  },
  {
    id: 2,
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Action / Superhero",
    poster: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg",
  },
  {
    id: 3,
    title: "Avengers: Infinity War",
    year: 2018,
    genre: "Action / Superhero",
    poster: "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg",
  },
  {
    id: 4,
    title: "Iron Man",
    year: 2008,
    genre: "Action / Sci-Fi",
    poster: "https://m.media-amazon.com/images/M/MV5BMTczNTI2ODUwOF5BMl5BanBnXkFtZTcwMTU0NTIzMw@@._V1_SX300.jpg",
  },
  {
    id: 5,
    title: "Iron Man 2",
    year: 2010,
    genre: "Action / Sci-Fi",
    poster: "https://m.media-amazon.com/images/M/MV5BMTM0MDgwNjMyMl5BMl5BanBnXkFtZTcwNTg3NzAzMw@@._V1_SX300.jpg",
  },
  {
    id: 6,
    title: "Iron Man 3",
    year: 2013,
    genre: "Action / Sci-Fi",
    poster: "https://m.media-amazon.com/images/M/MV5BMjE5MzcyNjk1M15BMl5BanBnXkFtZTcwMjQ4MjcxOQ@@._V1_SX300.jpg",
  },
  {
    id: 7,
    title: "Spider-Man: No Way Home",
    year: 2021,
    genre: "Action / Superhero",
    poster: "https://m.media-amazon.com/images/M/MV5BZWMyYzFjYTYtNTRjYi00OGExLWE2YzgtOGRmYjAxZTU3NzBiXkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg",
  },
  {
    id: 8,
    title: "Doctor Strange",
    year: 2016,
    genre: "Action / Fantasy",
    poster: "https://m.media-amazon.com/images/M/MV5BNjgwNzAzNjk1Nl5BMl5BanBnXkFtZTgwMzQ2NjI1OTE@._V1_SX300.jpg",
  },
];

function getZodiak(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "♈ Aries";
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "♉ Taurus";
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "♊ Gemini";
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "♋ Cancer";
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "♌ Leo";
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "♍ Virgo";
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "♎ Libra";
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "♏ Scorpio";
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "♐ Sagittarius";
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "♑ Capricorn";
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "♒ Aquarius";
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return "♓ Pisces";
  return "✨ Tidak diketahui";
}

function formatTanggal(dateString) {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function App() {
  const [userDate, setUserDate] = useState("");
  const [hasilZodiak, setHasilZodiak] = useState(null);

  const tiara = { birthDate: "2002-09-21", zodiak: getZodiak("2002-09-21") };

  function handleCek() {
    if (!userDate) {
      alert("Pilih tanggal lahir dulu ya! 🌿");
      return;
    }
    setHasilZodiak(getZodiak(userDate));
  }

  return (
    <div className="page">

      <section className="hero">
        <div className="leaf leaf-1">🌿</div>
        <div className="leaf leaf-2">🍃</div>
        <div className="leaf leaf-3">🌱</div>
        <div className="hero-inner">
          <p className="hero-greeting">✦ Halo, Selamat Datang ✦</p>
          <h1 className="hero-name">Tiara Bella Naodi</h1>
          <p className="hero-sub">Teknik Informatika · Universitas Teknologi Bandung</p>
        </div>
      </section>

      <section className="about-section">
        <div className="section-label">🌸 Tentang Saya</div>
        <div className="about-card">
          <div className="about-avatar">🌻</div>
          <div className="about-text">
            <p>
              Halo! Saya <strong>Tiara Bella Naodi</strong>, mahasiswi Teknik Informatika di Universitas Teknologi Bandung 💻✨
              Saya tertarik dengan dunia programming, desain, serta hal-hal baru yang bisa menambah pengalaman dan pengetahuan 🌷
              Saya juga senang mengeksplor kreativitas dan terus mengembangkan diri. 🌿
            </p>
            <p>
              Di waktu luang, saya suka menonton film, menggambar, membaca, belajar bahasa baru, dan menari. Saya juga bisa berbicara dalam <strong>Bahasa Indonesia</strong>,
              <strong> Bahasa Inggris</strong>, dan sedikit <strong>Bahasa Jepang</strong> — 日本語も少し話せます！
            </p>
            <div className="about-tags">
              <span className="tag">💻 Informatic Engineering</span>
              <span className="tag">🎨 Art</span>
              <span className="tag">🇯🇵 Nihongo</span>
              <span className="tag">🦸 Marvel Fan</span>
              <span className="tag">🌿 Nature & Animal Lover</span>
            </div>
          </div>
        </div>

        <div className="birth-info">
          <div className="birth-item">
            <span className="birth-icon">📅</span>
            <div>
              <p className="birth-label">Tanggal Lahir</p>
              <p className="birth-value">{formatTanggal(tiara.birthDate)}</p>
            </div>
          </div>
          <div className="birth-divider" />
          <div className="birth-item">
            <span className="birth-icon">⭐</span>
            <div>
              <p className="birth-label">Zodiak</p>
              <p className="birth-value">{tiara.zodiak}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="zodiak-section">
        <div className="section-label">🔮 Ayo Cek Punya Kamu!</div>
        <p className="zodiak-desc">Penasaran zodiakmu apa? Masukkan tanggal lahirmu di bawah ini ✨</p>
        <div className="zodiak-input-row">
          <input
            type="date"
            value={userDate}
            onChange={(e) => { setUserDate(e.target.value); setHasilZodiak(null); }}
            className="zodiak-input"
          />
          <button className="zodiak-btn" onClick={handleCek}>
            Cek Sekarang 🌿
          </button>
        </div>

        {hasilZodiak && (
          <div className="zodiak-result">
            <p className="result-text">
              Kamu lahir pada <strong>{formatTanggal(userDate)}</strong>,
            </p>
            <p className="result-zodiak">{hasilZodiak}</p>
            <p className="result-sub">Itulah zodiakmu! ✨</p>
          </div>
        )}
      </section>

      <section className="movies-section">
        <div className="section-label">🎬 Film yang Aku Suka</div>
        <p className="movies-desc">Kalau lagi bingung mau nonton apa, tonton ini deh 🦸‍♀️</p>
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>🌿 Made with love by Tiara Bella Naodi · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}