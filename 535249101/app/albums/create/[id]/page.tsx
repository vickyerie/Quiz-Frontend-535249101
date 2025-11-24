'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

interface Album {
  id: number;
  title: string;
  artist: string;
  year: number;
  genre: string;
  coverUrl: string;
  description?: string;
  createdAt: string;
}

export default function AlbumDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [album, setAlbum] = useState<Album | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAlbum();
  }, []);

  const fetchAlbum = async () => {
    try {
      const response = await fetch(`/api/albums/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setAlbum(data);
      } else {
        router.push('/not-found');
      }
    } catch (error) {
      console.error('Error fetching album:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Apakah Anda yakin ingin menghapus album ini?')) return;

    try {
      const response = await fetch(`/api/albums/${params.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        router.push('/albums');
      }
    } catch (error) {
      console.error('Error deleting album:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!album) {
    return null;
  }

  return (
    <div className="min-vh-100" style={{background: '#f8f9fa'}}>
      <nav className="navbar navbar-custom navbar-dark">
        <div className="container">
          <Link href="/" className="navbar-brand">
            <i className="bi bi-music-note-beamed me-2"></i>
            Music Album Manager
          </Link>
        </div>
      </nav>

      <div className="container py-5">
        <Link href="/albums" className="btn btn-outline-secondary mb-4">
          <i className="bi bi-arrow-left me-2"></i>
          Kembali ke List
        </Link>

        <div className="row g-4">
          <div className="col-md-5">
            <div className="card border-0 shadow-lg">
              <img 
                src={album.coverUrl} 
                alt={album.title}
                className="card-img-top"
                style={{height: '400px', objectFit: 'cover'}}
              />
            </div>
          </div>

          <div className="col-md-7">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h1 className="display-5 fw-bold mb-2">{album.title}</h1>
                    <h3 className="text-muted">{album.artist}</h3>
                  </div>
                  <div className="btn-group">
                    <Link 
                      href={`/albums/${album.id}/edit`}
                      className="btn btn-outline-primary"
                    >
                      <i className="bi bi-pencil me-2"></i>
                      Edit
                    </Link>
                    <button 
                      onClick={handleDelete}
                      className="btn btn-outline-danger"
                    >
                      <i className="bi bi-trash me-2"></i>
                      Delete
                    </button>
                  </div>
                </div>

                <hr />

                <div className="row mb-4">
                  <div className="col-6">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-calendar3 me-3" style={{fontSize: '1.5rem', color: '#667eea'}}></i>
                      <div>
                        <small className="text-muted d-block">Tahun Rilis</small>
                        <strong>{album.year}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-disc me-3" style={{fontSize: '1.5rem', color: '#667eea'}}></i>
                      <div>
                        <small className="text-muted d-block">Genre</small>
                        <strong>{album.genre}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {album.description && (
                  <div className="mb-4">
                    <h5 className="fw-bold mb-3">
                      <i className="bi bi-info-circle me-2"></i>
                      Tentang Album
                    </h5>
                    <p className="text-muted" style={{lineHeight: '1.8'}}>
                      {album.description}
                    </p>
                  </div>
                )}

                <div className="p-3 bg-light rounded">
                  <small className="text-muted">
                    <i className="bi bi-clock me-2"></i>
                    Ditambahkan pada {new Date(album.createdAt).toLocaleDateString('id-ID', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}