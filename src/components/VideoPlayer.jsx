
function VideoPlayer() {
  return (
    <section className="video-section">
      <h2>Watch Preview</h2>

      <video
        width="100%"
        height="400"
        controls
        poster=""
      >
        <source
          src="/videos/sample.mp4"
          type="video/mp4"
        />
        Your browser does not support video playback.
      </video>
    </section>
  );
}

export default VideoPlayer;
