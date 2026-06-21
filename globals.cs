@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    background-color: #060d1a;
    color: #e2e8f0;
  }
}

@layer utilities {
  .gradient-text {
    background: linear-gradient(135deg, #f1f5f9 40%, #93c5fd);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .gradient-text-blue {
    background: linear-gradient(135deg, #60a5fa, #a78bfa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .glass-card {
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
  }

  .glass-card-hover {
    transition: all 0.25s;
  }

  .glass-card-hover:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(96, 165, 250, 0.25);
    transform: translateY(-2px);
  }
}