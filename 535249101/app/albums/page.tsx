'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface Album {
  id: number;
  title: string;
  artist: string;
  year: number;
  genre: string;
  coverUrl: string;
  description?: string;
}

export default function AlbumsPage() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchAlbums();
  }, []);

  const fetchAlbums = async () => {
    try {
      const response = await fetch('/api/albums');
      const data = await response.json();
      setAlbums(data);
    } catch (error) {
      console.error('Error fetching albums:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus album ini?')) return;

    try {
      const response = await fetch(`/api/albums/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchAlbums();
      }
    } catch (error) {
      console.error('Error deleting album:', error);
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
          <Link href="/explore" className="btn btn-light">
            <i className="bi bi-search me-2"></i>
            Explore
          </Link>
        </div>
      </nav>

      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="display-5 fw-bold">Koleksi Album</h1>
          <Link href="/albums/create" className="btn btn-primary">
            <i className="bi bi-plus-circle me-2"></i>
            Tambah Album
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : albums.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-music-note" style={{fontSize: '4rem', color: '#ccc'}}></i>
            <p className="text-muted mt-3">Belum ada album. Tambahkan album pertama Anda!</p>
          </div>
        ) : (
          <div className="row g-4">
            {albums.map((album) => (
              <div key={album.id} className="col-md-6 col-lg-4 col-xl-3">
                <div className="card album-card border-0 shadow-sm h-100">
                  <img 
                    src={album.coverUrl} 
                    alt={album.title}
                    className="album-cover"
                    onClick={() => router.push(`/albums/${album.id}`)}
                  />
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{album.title}</h5>
                    <p className="card-text text-muted mb-1">{album.artist}</p>
                    <p className="card-text">
                      <small className="text-muted">
                        {album.year} • {album.genre}
                      </small>
                    </p>
                    <div className="d-flex gap-2 mt-3">
                      <Link 
                        href={`/albums/${album.id}`}
                        className="btn btn-sm btn-outline-primary flex-grow-1"
                      >
                        <i className="bi bi-eye me-1"></i>
                        Detail
                      </Link>
                      <Link 
                        href={`/albums/${album.id}/edit`}
                        className="btn btn-sm btn-outline-secondary"
                      >
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <button 
                        onClick={() => handleDelete(album.id)}
                        className="btn btn-sm btn-outline-danger"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}