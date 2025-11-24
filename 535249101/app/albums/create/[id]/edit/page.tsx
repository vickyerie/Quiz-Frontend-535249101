'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function EditAlbumPage() {
  const params = useParams();
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    year: new Date().getFullYear(),
    genre: '',
    coverUrl: '',
    description: '',
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchAlbum();
    }
  }, [params.id]);

  const fetchAlbum = async () => {
    try {
      const response = await fetch(`/api/albums/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          title: data.title,
          artist: data.artist,
          year: data.year,
          genre: data.genre,
          coverUrl: data.coverUrl,
          description: data.description || '',
        });
      } else {
        setError('Album tidak ditemukan');
      }
    } catch (error) {
      console.error('Error fetching album:', error);
      setError('Gagal memuat album');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch(`/api/albums/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push(`/albums/${params.id}`);
      } else {
        alert('Gagal mengupdate album');
      }
    } catch (error) {
      console.error('Error updating album:', error);
      alert('Terjadi kesalahan');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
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

  if (error) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-center">
          <i className="bi bi-exclamation-circle" style={{fontSize: '4rem', color: '#dc3545'}}></i>
          <h3 className="mt-3">{error}</h3>
          <Link href="/albums" className="btn btn-primary mt-3">
            Kembali ke List Album
          </Link>
        </div>
      </div>
    );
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
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="d-flex align-items-center mb-4">
                  <Link href={`/albums/${params.id}`} className="btn btn-outline-secondary me-3">
                    <i className="bi bi-arrow-left"></i>
                  </Link>
                  <h2 className="mb-0">Edit Album</h2>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="title" className="form-label">Judul Album *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="artist" className="form-label">Artis *</label>
                    <input
                      type="text"
                      className="form-control"
                      id="artist"
                      name="artist"
                      value={formData.artist}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="year" className="form-label">Tahun Rilis *</label>
                      <input
                        type="number"
                        className="form-control"
                        id="year"
                        name="year"
                        value={formData.year}
                        onChange={handleChange}
                        min="1900"
                        max={new Date().getFullYear()}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="genre" className="form-label">Genre *</label>
                      <select
                        className="form-select"
                        id="genre"
                        name="genre"
                        value={formData.genre}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Pilih Genre</option>
                        <option value="Pop">Pop</option>
                        <option value="Rock">Rock</option>
                        <option value="Jazz">Jazz</option>
                        <option value="Classical">Classical</option>
                        <option value="Hip Hop">Hip Hop</option>
                        <option value="Electronic">Electronic</option>
                        <option value="R&B">R&B</option>
                        <option value="Country">Country</option>
                        <option value="Indie">Indie</option>
                        <option value="Alternative">Alternative</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="coverUrl" className="form-label">URL Cover Album *</label>
                    <input
                      type="url"
                      className="form-control"
                      id="coverUrl"
                      name="coverUrl"
                      value={formData.coverUrl}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="description" className="form-label">Deskripsi</label>
                    <textarea
                      className="form-control"
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={3}
                    />
                  </div>

                  <div className="d-grid gap-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Menyimpan...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-save me-2"></i>
                          Update Album
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}