import React from 'react';

const DownloadSection = () => {
    return (
        <section className="download-section">
            <h2>Download ZeroTrace</h2>
            <p>Get the latest version of ZeroTrace for your platform:</p>
            <div className="download-links">
                <a href="/downloads/zerotrace-windows.zip" className="download-link">Download for Windows</a>
                <a href="/downloads/zerotrace-macos.zip" className="download-link">Download for macOS</a>
                <a href="/downloads/zerotrace-linux.zip" className="download-link">Download for Linux</a>
            </div>
        </section>
    );
};

export default DownloadSection;