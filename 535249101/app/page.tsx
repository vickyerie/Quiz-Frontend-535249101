import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center" 
         style={{
           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
         }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-lg border-0" style={{borderRadius: '20px'}}>
              <div className="card-body p-5 text-center">
                <div className="mb-4">
                  <i className="bi bi-music-note-beamed" style={{fontSize: '4rem', color: '#667eea'}}></i>
                </div>
                <h1 className="display-4 fw-bold mb-3" style={{color: '#2d3748'}}>
                  Music Album Manager
                </h1>
                <div className="mb-4 p-3 bg-light rounded">
                  <p className="mb-1"><strong>Nama:</strong> Vicky Erie Sukardi</p>
                  <p className="mb-1"><strong>NIM:</strong> 535249101</p>
                  <p className="mb-0"><strong>Topik:</strong> Music Album Collection</p>
                </div>
                <p className="lead mb-4 text-muted">
                  Kelola koleksi album musik favorit Anda dengan tampilan yang aesthetic dan modern
                </p>
                <div className="d-grid gap-3">
                  <Link href="/albums" className="btn btn-primary btn-lg" style={{borderRadius: '10px'}}>
                    <i className="bi bi-collection me-2"></i>
                    Lihat Koleksi Album
                  </Link>
                  <Link href="/explore" className="btn btn-outline-secondary btn-lg" style={{borderRadius: '10px'}}>
                    <i className="bi bi-search me-2"></i>
                    Explore Music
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