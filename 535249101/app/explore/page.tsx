'use client';

import { useState } from 'react';
import Link from 'next/link';

interface ExternalAlbum {
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl100: string;
  releaseDate: string;
  primaryGenreName: string;
  collectionViewUrl: string;
}

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [albums, setAlbums] = useState<ExternalAlbum[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setHasSearched(true);

    try {
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(searchQuery)}&entity=album&limit=20`
      );
      const data = await response.json();
      setAlbums(data.results || []);
    } catch (error) {
      console.error('Error fetching albums:', error);
      alert('Gagal mengambil data dari iTunes API');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100" style={{background: '#f8f9fa'}}>
      <nav className="navbar navbar-custom navbar-dark">
        <div className="container">
          <Link href="/" className="navbar-brand">
            <i className="bi bi-music-note-beamed me-2"></i>
            Music Album Manager
          </Link>
          <Link href="/albums" className="btn btn-light">
            <i className="bi bi-collection me-2"></i>
            Koleksi Saya
          </Link>
        </div>
      </nav>

      <div className="container py-5">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold mb-3">
            <i className="bi bi-compass me-3" style={{color: '#667eea'}}></i>
            Explore Music
          </h1>
          <p className="lead text-muted">
            Cari dan temukan album dari seluruh dunia menggunakan iTunes API
          </p>
        </div>

        <div className="row justify-content-center mb-5">
          <div className="col-md-8 col-lg-6">
            <form onSubmit={handleSearch}>
              <div className="input-group input-group-lg shadow-sm">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Cari artis atau album..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="btn btn-primary" type="submit" disabled={loading}>
                  {loading ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  ) : (
                    <i className="bi bi-search"></i>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" style={{width: '3rem', height: '3rem'}}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted mt-3">Mencari album...</p>
          </div>
        )}

        {!loading && hasSearched && albums.length === 0 && (
          <div className="text-center py-5">
            <i className="bi bi-inbox" style={{fontSize: '4rem', color: '#ccc'}}></i>
            <p className="text-muted mt-3">
              Tidak ada hasil untuk "{searchQuery}". Coba kata kunci lain.
            </p>
          </div>
        )}

        {!loading && albums.length > 0 && (
          <>
            <div className="mb-4">
              <h4 className="text-muted">
                Ditemukan {albums.length} album untuk "{searchQuery}"
              </h4>
            </div>
            <div className="row g-4">
              {albums.map((album) => (
                <div key={album.collectionId} className="col-md-6 col-lg-4 col-xl-3">
                  <div className="card album-card border-0 shadow-sm h-100">
                    <img 
                      src={album.artworkUrl100.replace('100x100', '300x300')} 
                      alt={album.collectionName}
                      className="album-cover"
                    />
                    <div className="card-body">
                      <h6 className="card-title fw-bold text-truncate" title={album.collectionName}>
                        {album.collectionName}
                      </h6>
                      <p className="card-text text-muted mb-1 text-truncate" title={album.artistName}>
                        {album.artistName}
                      </p>
                      <p className="card-text">
                        <small className="text-muted">
                          {new Date(album.releaseDate).getFullYear()} • {album.primaryGenreName}
                        </small>
                      </p>
                      <a 
                        href={album.collectionViewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-primary w-100 mt-2"
                      >
                        <i className="bi bi-apple me-1"></i>
                        Lihat di iTunes
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!hasSearched && (
          <div className="text-center py-5">
            <i className="bi bi-search" style={{fontSize: '4rem', color: '#ccc'}}></i>
            <p className="text-muted mt-3">
              Mulai cari artis atau album favorit Anda
            </p>
            <div className="mt-4">
              <p className="text-muted mb-2">Contoh pencarian populer:</p>
              <div className="d-flex gap-2 justify-content-center flex-wrap">
                {['Taylor Swift', 'The Beatles', 'Billie Eilish', 'Ed Sheeran'].map((artist) => (
                  <button 
                    key={artist}
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => {
                      setSearchQuery(artist);
                    }}
                  >
                    {artist}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}