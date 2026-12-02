import { defineConfig } from './src/main/defineConfig';

export default defineConfig({
  appId: 'org.holochain.dino-adventure',
  productName: 'Dino Adventure',
  version: '0.3.2-rc.0',
  macOSCodeSigning: true,
  windowsEVCodeSigning: false,
  fallbackToIndexHtml: true,
  autoUpdates: true,
  systray: true,
  webhapp: {
    url: 'https://github.com/holochain/dino-adventure/releases/download/v0.3.2-rc.0/dino-adventure-v0.3.2-rc.0.webhapp',
    sha256: '8215d8b5fe3a21aba96efb5431b4e4856d25ecb8b7064b252a0cab04e6fb96de',
  },
  passwordMode: 'password-optional',
  bootstrapUrl: 'https://dev-test-bootstrap2.holochain.org/',
  relayUrl: 'https://dev-test-bootstrap2.holochain.org/',
  bins: {
    holochainVersion: '0.7.2-rc.0',
    holochain: {
      sha256: {
        'x86_64-unknown-linux-gnu':
          '417ac065864f8f033986acdbf1825873ba5eba1aff34e6887f76150db342e25d',
        'aarch64-unknown-linux-gnu':
          '28a776c09980134a706bc29f460dded43ea3ada3935a690e95a4a8c6581b81d5',
        'x86_64-pc-windows-msvc.exe':
          '4051c9928970fa6ff4aa0ead9caa321b7ae8a9cf8dbbe49da0de6f9e719bcd1a',
        'x86_64-apple-darwin': '4e5a9b1dfae8c7acc7dab1ce2e09e2be00fea2efca782ac163d6b5c8345b8bbb',
        'aarch64-apple-darwin': '9dee4f30230886a6c199e337d475fdbceabcbd7b89299761464eae9bad6962de',
      },
    },
    lair: {
      sha256: {
        'x86_64-unknown-linux-gnu':
          '67b2619b84acfc9c1e85edc8e0ae6e3da2378ae204784e8bdd11f1c6a3696954',
        'aarch64-unknown-linux-gnu':
          '09d749c7bb8cd725f78fa3bc274c6c1505afe5465787f943fe16d52d2fe5adfc',
        'x86_64-pc-windows-msvc.exe':
          '960b38d14529b83d43148ae7493b2614f80e1a90f1551523b166ae6e22032e98',
        'x86_64-apple-darwin': '69f072a1356a055879b650207b78ad06de373339f23c447a87a3f9af820f3e23',
        'aarch64-apple-darwin': '37a6214cf15e11ac4ac45d9cc09340051bfb6e2ca5a454905121c3fde50f49ff',
      },
    },
  },
});
