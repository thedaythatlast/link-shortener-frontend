import { useState } from 'react';

function LinkShortener() {
    const [url, setUrl] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const [showError, setShowError] = useState('');
    const [loading, setLoading] = useState(false);
    const [newLink, setNewLink] = useState('');

    const shorten = async (url) => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:8000/shorten?url=${url}`); // CHANGE API PORT IF NEEDED
            if (!response.ok) throw new Error('Request failed');
            const result = await response.json();
            console.log(result);
            if (result.error != null) {
                setShowError(result.error);
                setShowSuccess(false);
            }
            else {
                setNewLink(result.shortened_link);
                setShowSuccess(true);
                setShowError('');
            }
        } catch (err) {
            setShowError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!url) return;

        setNewLink(shorten(url));

        // Reset form
        setUrl('');
    };

    return (
        <div className="link-shortener glass-card">
            <form onSubmit={handleSubmit} className="shortener-form">
                <div className="form-horizontal">
                    <div className="url-input-wrapper">
                        <span className="url-icon">🔗</span>
                        <input
                            type="url"
                            className="input-field url-input"
                            placeholder="https://example.com/verylongurlthatneedsshortening"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary">
                            Shorten
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => { setUrl(''); setShowSuccess(false); setShowError(''); }}
                        >
                            Clear
                        </button>
                    </div>
                </div>

                {showSuccess && (
                    <div className="success-message">
                        <span className="success-icon">✓</span>
                        <span>Link shortened successfully!</span>
                        <span className='short-url-wrapper'><a href={newLink}>{newLink}</a></span>
                    </div>
                )}
                {showError && (
                    <div className="error-message">
                        <span className="error-icon">✗</span>
                        <span>{showError}</span>
                    </div>
                )}
            </form>
        </div>
    );
}

export default LinkShortener;
