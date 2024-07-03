import '../../styles/dotflashing.css'; // CSSファイルをインポート

const DotFlashing = () => {
  return (
    <span className="dot-container">
      <span className="dot-flashing">.</span>
      <span className="dot-flashing">.</span>
      <span className="dot-flashing">.</span>
    </span>
  );
};

export default DotFlashing;
