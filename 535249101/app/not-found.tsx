import Link from 'next/link';

export default function NotFound() {
  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 text-center">
            <div className="card shadow-lg border-0" style={{borderRadius: '20px'}}>
              <div className="card-body p-5">
                <div className="mb-4">
                  <i 
                    className="bi bi-music-note-list" 
                    style={{fontSize: '5rem', color: '#667eea', opacity: 0.5}}
                  ></i>
                </div>
                <h1 className="display-1 fw-bold" style={{color: '#667eea'}}>404</h1>
                <h2 className="mb-3">Album Tidak Ditemukan</h2>
                <p className="text-muted mb-4">
                  Maaf, halaman atau album yang Anda cari tidak ditemukan. 
                  Mungkin sudah dihapus atau URL-nya salah.
                </p>
                <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
                  <Link href="/" className="btn btn-primary btn-lg px-4">
                    <i className="bi bi-house-door me-2"></i>
                    Kembali ke Home
                  </Link>
                  <Link href="/albums" className="btn btn-outline-secondary btn-lg px-4">
                    <i className="bi bi-collection me-2"></i>
                    Lihat Koleksi
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}