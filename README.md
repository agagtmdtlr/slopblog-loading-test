# SlopBlog 로딩 측정

[SlopBlog](https://github.com/agagtmdtlr/SlopBlog) 메인 페이지를 WebGPU 포팅 직전과 직후 버전으로 번갈아 열어 로딩 시간을 잽니다.

- `before/`: 포팅 직전, SlopBlog `92bc3bb` (2026.12.22-46, three.js)
- `after/`: 포팅 직후, SlopBlog `1b53c6c` (2026.12.22-47, WebGPU 직접 사용)
- `index.html`, `runner2.js`, `probe2.js`: 차례대로 열고 재는 화면

두 빌드에서 바꾼 것은 두 가지입니다: 브라우저 저장소 이름을 서로 나눴고, 로딩 기록을 바깥 스크립트가 읽게 했습니다.
