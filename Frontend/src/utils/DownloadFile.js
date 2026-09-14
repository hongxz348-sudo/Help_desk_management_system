const handleDownload = (filePath) => {
    const downloadUrl = `http://localhost:8000/api/tickets/download?path=${encodeURIComponent(filePath)}`;
    window.location.href = downloadUrl;
};
export default handleDownload;