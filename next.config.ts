import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 같은 와이파이의 휴대폰에서 PC의 IP로 개발 서버에 접속할 수 있게 허용합니다. (개발 모드 전용)
  // 허용하지 않으면 JS가 동작하지 않아 클릭 수가 기록되지 않습니다.
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
